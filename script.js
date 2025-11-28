// 五子棋游戏类
class GobangGame {
    constructor() {
        this.board = [];
        this.currentPlayer = 'black';
        this.gameMode = 'two-player';
        this.aiDifficulty = 'easy';
        this.gameOver = false;
        this.moveHistory = [];
        this.boardSize = 15;
        
        this.init();
    }

    // 初始化游戏
    init() {
        this.initBoard();
        this.bindEvents();
        this.updateGameStatus();
    }

    // 初始化棋盘
    initBoard() {
        this.board = [];
        for (let i = 0; i < this.boardSize; i++) {
            this.board[i] = [];
            for (let j = 0; j < this.boardSize; j++) {
                this.board[i][j] = null;
            }
        }
        this.renderBoard();
    }

    // 渲染棋盘
    renderBoard() {
        const boardElement = document.getElementById('board');
        boardElement.innerHTML = '';
        
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = i;
                cell.dataset.col = j;
                
                cell.addEventListener('click', () => this.handleCellClick(i, j));
                boardElement.appendChild(cell);
            }
        }
    }

    // 绑定事件
    bindEvents() {
        // 游戏模式切换
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.gameMode = e.target.dataset.mode;
                this.switchGameMode();
            });
        });

        // AI难度切换
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.aiDifficulty = e.target.dataset.difficulty;
            });
        });

        // 重新开始按钮
        document.getElementById('restartBtn').addEventListener('click', () => this.restartGame());

        // 悔棋按钮
        document.getElementById('undoBtn').addEventListener('click', () => this.undoMove());

        // 学习界面标签切换
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.switchLearningTab(e.target.dataset.tab);
            });
        });
    }

    // 切换游戏模式
    switchGameMode() {
        const gameMain = document.getElementById('gameMain');
        const learningContent = document.getElementById('learningContent');
        const aiDifficulty = document.getElementById('aiDifficulty');
        
        if (this.gameMode === 'learning') {
            gameMain.style.display = 'none';
            learningContent.style.display = 'block';
        } else {
            gameMain.style.display = 'block';
            learningContent.style.display = 'none';
            
            if (this.gameMode === 'ai') {
                aiDifficulty.style.display = 'block';
            } else {
                aiDifficulty.style.display = 'none';
            }
        }
        
        this.restartGame();
    }

    // 切换学习界面标签
    switchLearningTab(tabName) {
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');
    }

    // 处理单元格点击
    handleCellClick(row, col) {
        if (this.gameOver || this.board[row][col] !== null) {
            return;
        }

        // 落子
        this.makeMove(row, col, this.currentPlayer);
        
        // 检查胜负
        if (this.checkWin(row, col, this.currentPlayer)) {
            this.gameOver = true;
            this.updateGameStatus(`${this.currentPlayer === 'black' ? '黑方' : '白方'}获胜！`);
            this.highlightWinningStones(row, col, this.currentPlayer);
            return;
        }

        // 检查平局
        if (this.checkDraw()) {
            this.gameOver = true;
            this.updateGameStatus('平局！');
            return;
        }

        // 切换玩家
        this.currentPlayer = this.currentPlayer === 'black' ? 'white' : 'black';
        this.updateGameStatus();

        // AI回合
        if (this.gameMode === 'ai' && this.currentPlayer === 'white' && !this.gameOver) {
            setTimeout(() => this.aiMove(), 500);
        }
    }

    // 落子
    makeMove(row, col, player) {
        this.board[row][col] = player;
        this.moveHistory.push({ row, col, player });
        
        // 渲染棋子
        const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
        const stone = document.createElement('div');
        stone.className = `stone ${player}`;
        cell.appendChild(stone);
    }

    // 检查胜负
    checkWin(row, col, player) {
        const directions = [
            [0, 1],   // 水平
            [1, 0],   // 垂直
            [1, 1],   // 对角线1
            [1, -1]   // 对角线2
        ];

        for (const [dx, dy] of directions) {
            let count = 1;
            
            // 检查正方向
            for (let i = 1; i < 5; i++) {
                const newRow = row + dx * i;
                const newCol = col + dy * i;
                if (this.isValidPosition(newRow, newCol) && this.board[newRow][newCol] === player) {
                    count++;
                } else {
                    break;
                }
            }
            
            // 检查反方向
            for (let i = 1; i < 5; i++) {
                const newRow = row - dx * i;
                const newCol = col - dy * i;
                if (this.isValidPosition(newRow, newCol) && this.board[newRow][newCol] === player) {
                    count++;
                } else {
                    break;
                }
            }
            
            if (count >= 5) {
                return true;
            }
        }
        
        return false;
    }

    // 检查平局
    checkDraw() {
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] === null) {
                    return false;
                }
            }
        }
        return true;
    }

    // 检查位置是否有效
    isValidPosition(row, col) {
        return row >= 0 && row < this.boardSize && col >= 0 && col < this.boardSize;
    }

    // 高亮获胜棋子
    highlightWinningStones(row, col, player) {
        const directions = [
            [0, 1],   // 水平
            [1, 0],   // 垂直
            [1, 1],   // 对角线1
            [1, -1]   // 对角线2
        ];

        for (const [dx, dy] of directions) {
            const winningStones = [{ row, col }];
            
            // 检查正方向
            for (let i = 1; i < 5; i++) {
                const newRow = row + dx * i;
                const newCol = col + dy * i;
                if (this.isValidPosition(newRow, newCol) && this.board[newRow][newCol] === player) {
                    winningStones.push({ row: newRow, col: newCol });
                } else {
                    break;
                }
            }
            
            // 检查反方向
            for (let i = 1; i < 5; i++) {
                const newRow = row - dx * i;
                const newCol = col - dy * i;
                if (this.isValidPosition(newRow, newCol) && this.board[newRow][newCol] === player) {
                    winningStones.unshift({ row: newRow, col: newCol });
                } else {
                    break;
                }
            }
            
            if (winningStones.length >= 5) {
                // 高亮获胜棋子
                winningStones.forEach(stone => {
                    const cell = document.querySelector(`[data-row="${stone.row}"][data-col="${stone.col}"]`);
                    const stoneElement = cell.querySelector('.stone');
                    stoneElement.classList.add('win-stone');
                });
                break;
            }
        }
    }

    // AI落子
    aiMove() {
        let move;
        
        switch (this.aiDifficulty) {
            case 'easy':
                move = this.getEasyAIMove();
                break;
            case 'medium':
                move = this.getMediumAIMove();
                break;
            case 'hard':
                move = this.getHardAIMove();
                break;
            default:
                move = this.getEasyAIMove();
        }
        
        if (move) {
            this.handleCellClick(move.row, move.col);
        }
    }

    // 简单AI：随机落子
    getEasyAIMove() {
        const emptyCells = [];
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] === null) {
                    emptyCells.push({ row: i, col: j });
                }
            }
        }
        return emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }

    // 中等AI：优先防守，其次进攻
    getMediumAIMove() {
        // 检查是否有获胜机会
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] === null) {
                    this.board[i][j] = 'white';
                    if (this.checkWin(i, j, 'white')) {
                        this.board[i][j] = null;
                        return { row: i, col: j };
                    }
                    this.board[i][j] = null;
                }
            }
        }
        
        // 检查是否需要防守
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] === null) {
                    this.board[i][j] = 'black';
                    if (this.checkWin(i, j, 'black')) {
                        this.board[i][j] = null;
                        return { row: i, col: j };
                    }
                    this.board[i][j] = null;
                }
            }
        }
        
        // 随机落子
        return this.getEasyAIMove();
    }

    // 困难AI：评估局势，选择最佳位置
    getHardAIMove() {
        let bestScore = -Infinity;
        let bestMove = null;
        
        // 评估前几个可能的位置
        const candidates = this.getCandidateMoves();
        
        for (const move of candidates) {
            this.board[move.row][move.col] = 'white';
            const score = this.minimax(2, false);
            this.board[move.row][move.col] = null;
            
            if (score > bestScore) {
                bestScore = score;
                bestMove = move;
            }
        }
        
        return bestMove || this.getMediumAIMove();
    }

    // 获取候选落子位置
    getCandidateMoves() {
        const candidates = new Set();
        
        // 只考虑已有棋子周围的位置
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] !== null) {
                    for (let dx = -2; dx <= 2; dx++) {
                        for (let dy = -2; dy <= 2; dy++) {
                            const newRow = i + dx;
                            const newCol = j + dy;
                            if (this.isValidPosition(newRow, newCol) && this.board[newRow][newCol] === null) {
                                candidates.add(`${newRow},${newCol}`);
                            }
                        }
                    }
                }
            }
        }
        
        // 如果没有候选位置，随机选择
        if (candidates.size === 0) {
            return [{ row: Math.floor(this.boardSize / 2), col: Math.floor(this.boardSize / 2) }];
        }
        
        return Array.from(candidates).map(pos => {
            const [row, col] = pos.split(',').map(Number);
            return { row, col };
        });
    }

    // 极小极大算法
    minimax(depth, isMaximizing) {
        // 检查终止条件
        if (this.checkWinForPlayer('white')) {
            return 1000 + depth;
        }
        if (this.checkWinForPlayer('black')) {
            return -1000 - depth;
        }
        if (this.checkDraw() || depth === 0) {
            return this.evaluateBoard();
        }
        
        if (isMaximizing) {
            let maxScore = -Infinity;
            const candidates = this.getCandidateMoves();
            
            for (const move of candidates.slice(0, 10)) { // 限制候选数量，提高性能
                this.board[move.row][move.col] = 'white';
                const score = this.minimax(depth - 1, false);
                this.board[move.row][move.col] = null;
                maxScore = Math.max(maxScore, score);
            }
            return maxScore;
        } else {
            let minScore = Infinity;
            const candidates = this.getCandidateMoves();
            
            for (const move of candidates.slice(0, 10)) { // 限制候选数量，提高性能
                this.board[move.row][move.col] = 'black';
                const score = this.minimax(depth - 1, true);
                this.board[move.row][move.col] = null;
                minScore = Math.min(minScore, score);
            }
            return minScore;
        }
    }

    // 检查指定玩家是否获胜
    checkWinForPlayer(player) {
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] === player) {
                    if (this.checkWin(i, j, player)) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    // 评估棋盘分数
    evaluateBoard() {
        let score = 0;
        
        // 评估每个位置
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] === 'white') {
                    score += this.evaluatePosition(i, j, 'white');
                } else if (this.board[i][j] === 'black') {
                    score -= this.evaluatePosition(i, j, 'black');
                }
            }
        }
        
        return score;
    }

    // 评估单个位置的分数
    evaluatePosition(row, col, player) {
        const directions = [
            [0, 1],   // 水平
            [1, 0],   // 垂直
            [1, 1],   // 对角线1
            [1, -1]   // 对角线2
        ];
        
        let totalScore = 0;
        
        for (const [dx, dy] of directions) {
            let count = 1;
            let blocked = 0;
            
            // 检查正方向
            for (let i = 1; i < 5; i++) {
                const newRow = row + dx * i;
                const newCol = col + dy * i;
                if (this.isValidPosition(newRow, newCol)) {
                    if (this.board[newRow][newCol] === player) {
                        count++;
                    } else if (this.board[newRow][newCol] === null) {
                        break;
                    } else {
                        blocked++;
                        break;
                    }
                } else {
                    blocked++;
                    break;
                }
            }
            
            // 检查反方向
            for (let i = 1; i < 5; i++) {
                const newRow = row - dx * i;
                const newCol = col - dy * i;
                if (this.isValidPosition(newRow, newCol)) {
                    if (this.board[newRow][newCol] === player) {
                        count++;
                    } else if (this.board[newRow][newCol] === null) {
                        break;
                    } else {
                        blocked++;
                        break;
                    }
                } else {
                    blocked++;
                    break;
                }
            }
            
            // 根据连续棋子数量和阻塞情况计算分数
            if (count >= 5) {
                totalScore += 1000;
            } else if (count === 4) {
                if (blocked === 0) {
                    totalScore += 100;
                } else if (blocked === 1) {
                    totalScore += 10;
                }
            } else if (count === 3) {
                if (blocked === 0) {
                    totalScore += 20;
                } else if (blocked === 1) {
                    totalScore += 5;
                }
            } else if (count === 2) {
                if (blocked === 0) {
                    totalScore += 5;
                } else if (blocked === 1) {
                    totalScore += 1;
                }
            }
        }
        
        return totalScore;
    }

    // 重新开始游戏
    restartGame() {
        this.board = [];
        this.currentPlayer = 'black';
        this.gameOver = false;
        this.moveHistory = [];
        this.initBoard();
        this.updateGameStatus();
    }

    // 悔棋
    undoMove() {
        if (this.moveHistory.length === 0) {
            return;
        }
        
        const lastMove = this.moveHistory.pop();
        this.board[lastMove.row][lastMove.col] = null;
        
        // 移除棋子
        const cell = document.querySelector(`[data-row="${lastMove.row}"][data-col="${lastMove.col}"]`);
        cell.innerHTML = '';
        
        // 切换玩家
        this.currentPlayer = lastMove.player;
        this.gameOver = false;
        this.updateGameStatus();
        
        // 如果是AI模式，并且悔棋后是AI回合，需要再悔一步
        if (this.gameMode === 'ai' && this.currentPlayer === 'white' && this.moveHistory.length > 0) {
            const aiMove = this.moveHistory.pop();
            this.board[aiMove.row][aiMove.col] = null;
            const aiCell = document.querySelector(`[data-row="${aiMove.row}"][data-col="${aiMove.col}"]`);
            aiCell.innerHTML = '';
            this.currentPlayer = aiMove.player;
            this.updateGameStatus();
        }
    }

    // 更新游戏状态
    updateGameStatus(message = '') {
        const player1 = document.getElementById('player1');
        const player2 = document.getElementById('player2');
        const gameStatus = document.getElementById('gameStatus');
        
        // 更新玩家状态
        player1.classList.remove('current');
        player2.classList.remove('current');
        
        if (this.currentPlayer === 'black') {
            player1.classList.add('current');
        } else {
            player2.classList.add('current');
        }
        
        // 更新状态消息
        if (message) {
            gameStatus.innerHTML = `<p>${message}</p>`;
        } else {
            gameStatus.innerHTML = `<p>${this.currentPlayer === 'black' ? '黑方' : '白方'}回合</p>`;
        }
    }

    // 切换学习标签
    switchLearningTab(tabName) {
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');
    }
}

// 游戏初始化
document.addEventListener('DOMContentLoaded', () => {
    new GobangGame();
});