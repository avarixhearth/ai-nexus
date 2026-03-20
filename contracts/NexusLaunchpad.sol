// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title NexusToken
 * @dev ERC-20 token created by the Nexus Launchpad
 */
contract NexusToken is ERC20, Ownable {
    uint8 private _decimals;

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 totalSupply_,
        uint8 decimals_,
        address creator_
    ) ERC20(name_, symbol_) Ownable(creator_) {
        _decimals = decimals_;
        _mint(creator_, totalSupply_ * 10 ** decimals_);
    }

    function decimals() public view virtual override returns (uint8) {
        return _decimals;
    }
}

/**
 * @title NexusLaunchpad
 * @dev Token factory with bonding curve pricing for Mantle AI Nexus.
 *      Users can create tokens and trade them via a bonding curve.
 *      Once a token reaches the graduation threshold, liquidity is locked.
 */
contract NexusLaunchpad is Ownable, ReentrancyGuard {

    // ── Structs ──────────────────────────────────────────────
    struct TokenInfo {
        address tokenAddress;
        address creator;
        string  name;
        string  symbol;
        uint256 totalSupply;
        uint256 createdAt;
        uint256 curveSupply;      // tokens sold via bonding curve
        uint256 curveBalance;     // MNT collected in curve
        bool    graduated;        // true once graduation threshold is met
    }

    // ── State ────────────────────────────────────────────────
    uint256 public protocolFeeBps = 100;           // 1%
    uint256 public graduationThreshold = 10 ether; // MNT needed to graduate
    uint256 public curveCoefficient = 1e12;        // price = curveCoefficient * supply

    uint256 public tokenCount;
    mapping(uint256 => TokenInfo) public tokens;
    mapping(address => uint256)   public tokenIdByAddress;
    mapping(address => uint256[]) public tokensByCreator;

    address public feeRecipient;

    // ── Events ───────────────────────────────────────────────
    event TokenCreated(uint256 indexed id, address indexed token, address indexed creator, string name, string symbol, uint256 supply);
    event TokenBought(uint256 indexed id, address indexed buyer, uint256 mntIn, uint256 tokensOut);
    event TokenSold(uint256 indexed id, address indexed seller, uint256 tokensIn, uint256 mntOut);
    event TokenGraduated(uint256 indexed id, address indexed token, uint256 liquidityLocked);
    event FeeCollected(address indexed recipient, uint256 amount);

    // ── Constructor ──────────────────────────────────────────
    constructor() Ownable(msg.sender) {
        feeRecipient = msg.sender;
    }

    // ── Token Creation ───────────────────────────────────────
    function createToken(
        string calldata name_,
        string calldata symbol_,
        uint256 totalSupply_
    ) external returns (uint256 id, address tokenAddress) {
        require(bytes(name_).length > 0, "Name required");
        require(bytes(symbol_).length > 0, "Symbol required");
        require(totalSupply_ > 0, "Supply must be > 0");

        NexusToken token = new NexusToken(name_, symbol_, totalSupply_, 18, address(this));

        id = tokenCount++;
        tokens[id] = TokenInfo({
            tokenAddress: address(token),
            creator: msg.sender,
            name: name_,
            symbol: symbol_,
            totalSupply: totalSupply_ * 1e18,
            createdAt: block.timestamp,
            curveSupply: 0,
            curveBalance: 0,
            graduated: false
        });
        tokenIdByAddress[address(token)] = id;
        tokensByCreator[msg.sender].push(id);

        emit TokenCreated(id, address(token), msg.sender, name_, symbol_, totalSupply_);
        return (id, address(token));
    }

    // ── Bonding Curve: Buy ───────────────────────────────────
    function buyToken(uint256 id) external payable nonReentrant {
        TokenInfo storage info = tokens[id];
        require(info.tokenAddress != address(0), "Token not found");
        require(!info.graduated, "Token graduated");
        require(msg.value > 0, "Send MNT");

        uint256 fee = (msg.value * protocolFeeBps) / 10000;
        uint256 netAmount = msg.value - fee;

        // Calculate tokens out from bonding curve: tokens = sqrt(2 * netAmount / coefficient + currentSupply^2) - currentSupply
        uint256 currentSq = info.curveSupply * info.curveSupply;
        uint256 newSq = currentSq + (2 * netAmount * 1e18 / curveCoefficient);
        uint256 newSupply = sqrt(newSq);
        uint256 tokensOut = newSupply - info.curveSupply;

        require(tokensOut > 0, "Amount too small");
        require(info.curveSupply + tokensOut <= info.totalSupply, "Exceeds supply");

        info.curveSupply += tokensOut;
        info.curveBalance += netAmount;

        // Transfer fee
        if (fee > 0) {
            (bool feeOk,) = feeRecipient.call{value: fee}("");
            require(feeOk, "Fee transfer failed");
            emit FeeCollected(feeRecipient, fee);
        }

        // Transfer tokens to buyer
        ERC20(info.tokenAddress).transfer(msg.sender, tokensOut);

        emit TokenBought(id, msg.sender, msg.value, tokensOut);

        // Check graduation
        if (info.curveBalance >= graduationThreshold) {
            info.graduated = true;
            emit TokenGraduated(id, info.tokenAddress, info.curveBalance);
        }
    }

    // ── Bonding Curve: Sell ──────────────────────────────────
    function sellToken(uint256 id, uint256 amount) external nonReentrant {
        TokenInfo storage info = tokens[id];
        require(info.tokenAddress != address(0), "Token not found");
        require(!info.graduated, "Token graduated");
        require(amount > 0, "Amount must be > 0");

        // Transfer tokens from seller to contract
        ERC20(info.tokenAddress).transferFrom(msg.sender, address(this), amount);

        // Calculate MNT out: mntOut = coefficient * (currentSupply^2 - (currentSupply - amount)^2) / (2 * 1e18)
        uint256 newSupply = info.curveSupply - amount;
        uint256 mntOut = curveCoefficient * (info.curveSupply * info.curveSupply - newSupply * newSupply) / (2 * 1e18);

        uint256 fee = (mntOut * protocolFeeBps) / 10000;
        uint256 netMnt = mntOut - fee;

        info.curveSupply = newSupply;
        info.curveBalance -= mntOut;

        // Transfer fee
        if (fee > 0) {
            (bool feeOk,) = feeRecipient.call{value: fee}("");
            require(feeOk, "Fee transfer failed");
            emit FeeCollected(feeRecipient, fee);
        }

        // Transfer MNT to seller
        (bool ok,) = msg.sender.call{value: netMnt}("");
        require(ok, "MNT transfer failed");

        emit TokenSold(id, msg.sender, amount, netMnt);
    }

    // ── View Functions ───────────────────────────────────────
    function getPrice(uint256 id) external view returns (uint256) {
        TokenInfo storage info = tokens[id];
        return curveCoefficient * info.curveSupply / 1e18;
    }

    function getTokensByCreator(address creator) external view returns (uint256[] memory) {
        return tokensByCreator[creator];
    }

    function getTokenInfo(uint256 id) external view returns (TokenInfo memory) {
        return tokens[id];
    }

    // ── Admin ────────────────────────────────────────────────
    function setProtocolFee(uint256 bps) external onlyOwner {
        require(bps <= 500, "Max 5%");
        protocolFeeBps = bps;
    }

    function setFeeRecipient(address recipient) external onlyOwner {
        require(recipient != address(0), "Invalid address");
        feeRecipient = recipient;
    }

    function setGraduationThreshold(uint256 threshold) external onlyOwner {
        graduationThreshold = threshold;
    }

    // ── Internal ─────────────────────────────────────────────
    function sqrt(uint256 x) internal pure returns (uint256 y) {
        if (x == 0) return 0;
        uint256 z = (x + 1) / 2;
        y = x;
        while (z < y) {
            y = z;
            z = (x / z + z) / 2;
        }
    }

    receive() external payable {}
}
