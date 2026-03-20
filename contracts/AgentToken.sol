// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title AgentToken
 * @dev ERC-20 token representing co-ownership of an AI agent on Mantle.
 *      Holders share in the agent's trading profits through a performance fee model.
 */
contract AgentToken is ERC20, Ownable {
    uint8 private _decimals;

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 totalSupply_,
        address creator_
    ) ERC20(name_, symbol_) Ownable(creator_) {
        _decimals = 18;
        _mint(creator_, totalSupply_ * 1e18);
    }

    function decimals() public view virtual override returns (uint8) {
        return _decimals;
    }
}

/**
 * @title AgentHub
 * @dev Factory and management contract for AI agents on Mantle AI Nexus.
 *
 *      - Creators deploy an agent with its own ERC-20 token.
 *      - Performance fees (10%): 7% to creator, 3% to protocol.
 *      - Agents track on-chain performance metrics.
 *      - Token holders have co-ownership in the agent's profits.
 */
contract AgentHub is Ownable, ReentrancyGuard {

    // ── Structs ──────────────────────────────────────────────
    struct AgentInfo {
        address tokenAddress;
        address creator;
        string  name;
        string  ticker;
        string  personality;
        uint256 totalSupply;
        uint256 createdAt;
        uint256 totalProfits;
        uint256 totalLosses;
        uint256 totalTrades;
        uint256 winCount;
        bool    active;
    }

    struct PerformanceRecord {
        uint256 timestamp;
        int256  pnl;        // profit/loss in MNT (wei)
        string  action;     // trade description
    }

    // ── State ────────────────────────────────────────────────
    uint256 public creatorFeeBps = 700;  // 7% of profits to creator
    uint256 public protocolFeeBps = 300; // 3% of profits to protocol
    uint256 public agentCount;

    mapping(uint256 => AgentInfo) public agents;
    mapping(address => uint256)   public agentIdByToken;
    mapping(address => uint256[]) public agentsByCreator;
    mapping(uint256 => PerformanceRecord[]) public performanceHistory;

    address public feeRecipient;

    // ── Events ───────────────────────────────────────────────
    event AgentCreated(uint256 indexed id, address indexed token, address indexed creator, string name, string ticker);
    event TradeRecorded(uint256 indexed id, int256 pnl, string action);
    event ProfitDistributed(uint256 indexed id, uint256 creatorFee, uint256 protocolFee);
    event AgentDeactivated(uint256 indexed id);

    // ── Constructor ──────────────────────────────────────────
    constructor() Ownable(msg.sender) {
        feeRecipient = msg.sender;
    }

    // ── Agent Creation ───────────────────────────────────────
    function createAgent(
        string calldata name_,
        string calldata ticker_,
        string calldata personality_,
        uint256 totalSupply_
    ) external returns (uint256 id, address tokenAddress) {
        require(bytes(name_).length > 0, "Name required");
        require(bytes(ticker_).length > 0, "Ticker required");
        require(totalSupply_ > 0, "Supply must be > 0");

        AgentToken token = new AgentToken(name_, ticker_, totalSupply_, msg.sender);

        id = agentCount++;
        agents[id] = AgentInfo({
            tokenAddress: address(token),
            creator: msg.sender,
            name: name_,
            ticker: ticker_,
            personality: personality_,
            totalSupply: totalSupply_ * 1e18,
            createdAt: block.timestamp,
            totalProfits: 0,
            totalLosses: 0,
            totalTrades: 0,
            winCount: 0,
            active: true
        });
        agentIdByToken[address(token)] = id;
        agentsByCreator[msg.sender].push(id);

        emit AgentCreated(id, address(token), msg.sender, name_, ticker_);
        return (id, address(token));
    }

    // ── Record Trade Performance ─────────────────────────────
    function recordTrade(
        uint256 id,
        int256  pnl,
        string calldata action
    ) external payable nonReentrant {
        AgentInfo storage agent = agents[id];
        require(agent.tokenAddress != address(0), "Agent not found");
        require(agent.active, "Agent inactive");
        require(msg.sender == agent.creator, "Only creator");

        agent.totalTrades++;

        if (pnl > 0) {
            uint256 profit = uint256(pnl);
            agent.totalProfits += profit;
            agent.winCount++;

            // Distribute performance fees from the profit sent with the call
            if (msg.value >= profit) {
                uint256 creatorFee = (profit * creatorFeeBps) / 10000;
                uint256 protocolFee = (profit * protocolFeeBps) / 10000;

                (bool creatorOk,) = agent.creator.call{value: creatorFee}("");
                require(creatorOk, "Creator fee failed");

                (bool protocolOk,) = feeRecipient.call{value: protocolFee}("");
                require(protocolOk, "Protocol fee failed");

                // Remaining goes back to agent pool (stays in contract)
                emit ProfitDistributed(id, creatorFee, protocolFee);
            }
        } else if (pnl < 0) {
            agent.totalLosses += uint256(-pnl);
        }

        performanceHistory[id].push(PerformanceRecord({
            timestamp: block.timestamp,
            pnl: pnl,
            action: action
        }));

        emit TradeRecorded(id, pnl, action);
    }

    // ── Deactivate Agent ─────────────────────────────────────
    function deactivateAgent(uint256 id) external {
        AgentInfo storage agent = agents[id];
        require(msg.sender == agent.creator || msg.sender == owner(), "Not authorized");
        agent.active = false;
        emit AgentDeactivated(id);
    }

    // ── View Functions ───────────────────────────────────────
    function getAgent(uint256 id) external view returns (AgentInfo memory) {
        return agents[id];
    }

    function getAgentsByCreator(address creator) external view returns (uint256[] memory) {
        return agentsByCreator[creator];
    }

    function getWinRate(uint256 id) external view returns (uint256) {
        AgentInfo storage agent = agents[id];
        if (agent.totalTrades == 0) return 0;
        return (agent.winCount * 10000) / agent.totalTrades; // basis points
    }

    function getROI(uint256 id) external view returns (int256) {
        AgentInfo storage agent = agents[id];
        if (agent.totalProfits == 0 && agent.totalLosses == 0) return 0;
        int256 netPnl = int256(agent.totalProfits) - int256(agent.totalLosses);
        return netPnl;
    }

    function getPerformanceHistory(uint256 id) external view returns (PerformanceRecord[] memory) {
        return performanceHistory[id];
    }

    function getPerformanceHistoryLength(uint256 id) external view returns (uint256) {
        return performanceHistory[id].length;
    }

    // ── Admin ────────────────────────────────────────────────
    function setFees(uint256 creatorBps, uint256 protocolBps) external onlyOwner {
        require(creatorBps + protocolBps <= 2000, "Max 20% total");
        creatorFeeBps = creatorBps;
        protocolFeeBps = protocolBps;
    }

    function setFeeRecipient(address recipient) external onlyOwner {
        require(recipient != address(0), "Invalid address");
        feeRecipient = recipient;
    }

    receive() external payable {}
}
