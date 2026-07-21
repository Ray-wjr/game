const stoneCarvingImages = [
  {
    id: '1',
    name: '千手观音',
    description: '宝顶山石刻最著名的造像之一，共有1007只手，每只手中持有不同法器，象征观音菩萨的慈悲与智慧。',
    history: '建于南宋时期，位于宝顶山石窟第8龛。这尊千手观音是中国石窟艺术中规模最大、保存最完整的千手观音造像。',
    artisticValue: '采用对称构图，千手千眼层层展开，如同孔雀开屏。雕刻精细，每只手的姿态各异，展现了宋代雕刻艺术的高超水平。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dazu%20Rock%20Carvings%20Thousand%20Armed%20Guanyin%20Bodhisattva%20ancient%20stone%20sculpture%20Chinese%20Buddhist%20art%20detailed%20carving&image_size=square_hd'
  },
  {
    id: '2',
    name: '文殊菩萨',
    description: '文殊菩萨是佛教智慧的象征，骑乘青狮，手持宝剑，寓意以智慧之剑斩断烦恼。',
    history: '位于北山石刻"心神车窟"内，开凿于晚唐时期。与普贤菩萨相对，共同构成了佛教智慧与行愿的象征。',
    artisticValue: '文殊菩萨面容慈祥，衣纹流畅，青狮造型威猛生动。雕刻技法精湛，体现了晚唐时期佛教造像的艺术风格。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dazu%20Rock%20Carvings%20Manjusri%20Bodhisattva%20riding%20lion%20ancient%20Chinese%20Buddhist%20stone%20sculpture&image_size=square_hd'
  },
  {
    id: '3',
    name: '普贤菩萨',
    description: '普贤菩萨是佛教行愿的象征，骑乘六牙白象，代表大行愿力。',
    history: '位于北山石刻"心神车窟"内，与文殊菩萨并称为"华严三圣"之一，展现了佛教文化中智慧与实践并重的理念。',
    artisticValue: '普贤菩萨仪态端庄，六牙白象雕刻精细，象鼻卷曲，象牙分明。整体造型稳重庄严，具有极高的艺术价值。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dazu%20Rock%20Carvings%20Samantabhadra%20Bodhisattva%20riding%20white%20elephant%20ancient%20Chinese%20Buddhist%20stone%20sculpture&image_size=square_hd'
  },
  {
    id: '4',
    name: '六道轮回',
    description: '描绘佛教六道轮回的概念，展现了众生在地狱、饿鬼、畜生、阿修罗、人间、天界六道中生死流转的景象。',
    history: '位于宝顶山石刻第10龛，建于南宋时期。是中国石窟艺术中表现六道轮回主题最完整、最生动的作品。',
    artisticValue: '画面构图复杂，人物形象丰富多样，既有恐怖的地狱景象，也有祥和的天界画面。雕刻细腻，层次分明。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dazu%20Rock%20Carvings%20Six%20Realms%20of%20Reincarnation%20Buddhist%20wheel%20of%20life%20ancient%20stone%20carving&image_size=square_hd'
  },
  {
    id: '5',
    name: '释迦牟尼涅槃像',
    description: '展现释迦牟尼佛在娑罗双树下涅槃的场景，众弟子围绕哀悼。',
    history: '位于宝顶山石刻第11龛，建于南宋时期。是中国最大的涅槃石刻造像之一。',
    artisticValue: '佛像长31米，侧卧于石台上，神态安详。众弟子表情各异，有的悲痛欲绝，有的平静沉思，展现了高超的写实技巧。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dazu%20Rock%20Carvings%20Buddha%20Nirvana%20reclining%20position%20disciples%20mourning%20ancient%20Chinese%20stone%20art&image_size=square_hd'
  },
  {
    id: '6',
    name: '道教造像',
    description: '南山石刻以道教造像为主，展现了道教诸神的形象，体现了中国传统文化中"三教合一"的独特现象。',
    history: '位于南山石刻，开凿于南宋至明代。是中国道教石窟艺术的重要代表。',
    artisticValue: '造像风格独特，既保留了道教神仙的飘逸气质，又吸收了佛教造像的写实技法，形成了独特的艺术风格。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dazu%20Rock%20Carvings%20Taoist%20deities%20ancient%20Chinese%20stone%20sculpture%20traditional%20religious%20art&image_size=square_hd'
  }
];

const gameState = {
  currentImageIndex: 0,
  difficulty: 3,
  puzzlePieces: [],
  selectedPiece: null,
  moves: 0,
  time: 0,
  isCompleted: false,
  hintsUsed: 0,
  stars: 0,
  timerInterval: null,
  pieceImages: {}
};

function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function countInversions(arr) {
  let inversions = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] > arr[j]) {
        inversions++;
      }
    }
  }
  return inversions;
}

function isSolvable(arr, gridSize) {
  const totalPieces = gridSize * gridSize;
  const emptyValue = totalPieces - 1;
  const inversions = countInversions(arr.filter(n => n !== emptyValue));
  
  if (gridSize % 2 === 1) {
    return inversions % 2 === 0;
  } else {
    const emptyRow = Math.floor(arr.indexOf(emptyValue) / gridSize);
    const emptyRowFromBottom = gridSize - emptyRow;
    return (inversions + emptyRowFromBottom) % 2 === 1;
  }
}

function generatePuzzle(gridSize) {
  const totalPieces = gridSize * gridSize;
  let pieces;
  
  do {
    pieces = shuffleArray(Array.from({ length: totalPieces }, (_, i) => i));
  } while (!isSolvable(pieces, gridSize) || isAlreadySolved(pieces));
  
  return pieces;
}

function isAlreadySolved(pieces) {
  for (let i = 0; i < pieces.length; i++) {
    if (pieces[i] !== i) {
      return false;
    }
  }
  return true;
}

function checkWin(pieces) {
  return isAlreadySolved(pieces);
}

function swapPieces(pieces, index1, index2) {
  const newPieces = [...pieces];
  [newPieces[index1], newPieces[index2]] = [newPieces[index2], newPieces[index1]];
  return newPieces;
}

function getEmptyIndex(pieces) {
  return pieces.indexOf(pieces.length - 1);
}

function isValidMove(pieces, clickedIndex, gridSize) {
  const emptyIndex = getEmptyIndex(pieces);
  const clickedRow = Math.floor(clickedIndex / gridSize);
  const clickedCol = clickedIndex % gridSize;
  const emptyRow = Math.floor(emptyIndex / gridSize);
  const emptyCol = emptyIndex % gridSize;
  
  return (Math.abs(clickedRow - emptyRow) === 1 && clickedCol === emptyCol) ||
         (Math.abs(clickedCol - emptyCol) === 1 && clickedRow === emptyRow);
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function calculateStars(time, moves, difficulty) {
  const baseTime = difficulty * 60;
  const baseMoves = difficulty * difficulty * 10;
  
  const timeScore = Math.max(0, 1 - time / (baseTime * 3));
  const movesScore = Math.max(0, 1 - moves / (baseMoves * 3));
  const avgScore = (timeScore + movesScore) / 2;
  
  if (avgScore >= 0.8) return 3;
  if (avgScore >= 0.5) return 2;
  return 1;
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
}

function updateTimer() {
  if (!gameState.isCompleted) {
    gameState.time++;
    document.getElementById('timer').textContent = formatTime(gameState.time);
    document.getElementById('stat-time').textContent = formatTime(gameState.time);
  }
}

function renderPuzzle() {
  const board = document.getElementById('puzzle-board');
  board.innerHTML = '';
  board.className = `puzzle-board puzzle-${gameState.difficulty}`;
  
  const image = stoneCarvingImages[gameState.currentImageIndex];
  const totalPieces = gameState.difficulty * gameState.difficulty;
  const emptyValue = totalPieces - 1;
  const gridSize = gameState.difficulty;
  
  gameState.puzzlePieces.forEach((piece, index) => {
    const pieceElement = document.createElement('div');
    pieceElement.className = 'puzzle-piece';
    pieceElement.dataset.index = index;
    
    if (piece === emptyValue) {
      pieceElement.classList.add('empty');
    } else {
      pieceElement.style.backgroundImage = `url(${image.imageUrl})`;
      pieceElement.style.backgroundSize = `${gridSize * 100}% ${gridSize * 100}%`;
      pieceElement.style.backgroundRepeat = 'no-repeat';
      
      const pieceRow = Math.floor(piece / gridSize);
      const pieceCol = piece % gridSize;
      
      const x = gridSize === 1 ? 50 : (pieceCol / (gridSize - 1)) * 100;
      const y = gridSize === 1 ? 50 : (pieceRow / (gridSize - 1)) * 100;
      
      pieceElement.style.backgroundPosition = `${x}% ${y}%`;
    }
    
    if (gameState.selectedPiece === index) {
      pieceElement.classList.add('selected');
    }
    
    pieceElement.addEventListener('click', () => handlePieceClick(index));
    board.appendChild(pieceElement);
  });
}

function handlePieceClick(index) {
  if (gameState.isCompleted) return;
  
  const { puzzlePieces, difficulty, moves, selectedPiece } = gameState;
  
  if (selectedPiece !== null) {
    if (selectedPiece === index) {
      gameState.selectedPiece = null;
      renderPuzzle();
      return;
    }
    
    if (isValidMove(puzzlePieces, selectedPiece, difficulty)) {
      const emptyIndex = getEmptyIndex(puzzlePieces);
      if (selectedPiece === emptyIndex) {
        gameState.selectedPiece = index;
        renderPuzzle();
        return;
      }
      
      if (isValidMove(puzzlePieces, index, difficulty)) {
        const newPieces = swapPieces(puzzlePieces, selectedPiece, index);
        const isWin = checkWin(newPieces);
        
        if (isWin) {
          gameState.stars = calculateStars(gameState.time, moves + 1, difficulty);
          gameState.puzzlePieces = newPieces;
          gameState.moves = moves + 1;
          gameState.isCompleted = true;
          gameState.selectedPiece = null;
          renderPuzzle();
          showCompletion();
          setTimeout(() => {
            goToComplete();
          }, 2000);
        } else {
          gameState.puzzlePieces = newPieces;
          gameState.moves = moves + 1;
          gameState.selectedPiece = null;
          renderPuzzle();
          updateMoves();
        }
        return;
      }
    }
    
    gameState.selectedPiece = index;
    renderPuzzle();
    return;
  }
  
  if (isValidMove(puzzlePieces, index, difficulty)) {
    const emptyIndex = getEmptyIndex(puzzlePieces);
    const newPieces = swapPieces(puzzlePieces, index, emptyIndex);
    const isWin = checkWin(newPieces);
    
    if (isWin) {
      gameState.stars = calculateStars(gameState.time, moves + 1, difficulty);
      gameState.puzzlePieces = newPieces;
      gameState.moves = moves + 1;
      gameState.isCompleted = true;
      renderPuzzle();
      showCompletion();
      setTimeout(() => {
        goToComplete();
      }, 2000);
    } else {
      gameState.puzzlePieces = newPieces;
      gameState.moves = moves + 1;
      renderPuzzle();
      updateMoves();
    }
  } else {
    gameState.selectedPiece = index;
    renderPuzzle();
  }
}

function updateMoves() {
  document.getElementById('moves').textContent = gameState.moves;
  document.getElementById('stat-moves').textContent = gameState.moves;
}

function showCompletion() {
  const completion = document.getElementById('completion-message');
  completion.classList.add('show');
  document.getElementById('final-time').textContent = formatTime(gameState.time);
  document.getElementById('final-moves').textContent = gameState.moves;
}

function startGame() {
  gameState.puzzlePieces = generatePuzzle(gameState.difficulty);
  gameState.moves = 0;
  gameState.time = 0;
  gameState.isCompleted = false;
  gameState.selectedPiece = null;
  gameState.hintsUsed = 0;
  gameState.stars = 0;
  
  updateMoves();
  document.getElementById('timer').textContent = '00:00';
  document.getElementById('stat-time').textContent = '00:00';
  
  const image = stoneCarvingImages[gameState.currentImageIndex];
  document.getElementById('game-image-name').textContent = image.name;
  document.getElementById('game-difficulty').textContent = `${gameState.difficulty}x${gameState.difficulty}`;
  document.getElementById('game-title').textContent = image.name;
  document.getElementById('game-grid-size').textContent = `${gameState.difficulty}x${gameState.difficulty}`;
  document.getElementById('reference-img').src = image.imageUrl;
  document.getElementById('modal-title').textContent = image.name;
  document.getElementById('modal-image').src = image.imageUrl;
  
  document.getElementById('completion-message').classList.remove('show');
  
  showPage('game-page');
  
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }
  
  const img = new Image();
  img.onload = () => {
    renderPuzzle();
    gameState.timerInterval = setInterval(updateTimer, 1000);
  };
  img.onerror = () => {
    renderPuzzle();
    gameState.timerInterval = setInterval(updateTimer, 1000);
  };
  img.src = image.imageUrl;
}

function goToComplete() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }
  
  const image = stoneCarvingImages[gameState.currentImageIndex];
  
  document.getElementById('complete-image-name').textContent = image.name;
  document.getElementById('complete-difficulty').textContent = `${gameState.difficulty}x${gameState.difficulty}`;
  document.getElementById('complete-time').textContent = formatTime(gameState.time);
  document.getElementById('complete-moves').textContent = gameState.moves;
  
  const stars = document.querySelectorAll('#complete-stars .star');
  stars.forEach((star, index) => {
    if (index < gameState.stars) {
      star.classList.add('filled');
    } else {
      star.classList.remove('filled');
    }
  });
  
  document.getElementById('knowledge-img').src = image.imageUrl;
  document.getElementById('knowledge-title').textContent = image.name;
  document.getElementById('knowledge-description').textContent = image.description;
  document.getElementById('knowledge-history').textContent = image.history;
  document.getElementById('knowledge-artistic').textContent = image.artisticValue;
  
  showPage('complete-page');
}

function useHint() {
  if (gameState.isCompleted) return;
  
  const { puzzlePieces, difficulty } = gameState;
  const correctPositions = [];
  
  puzzlePieces.forEach((piece, index) => {
    if (piece !== puzzlePieces.length - 1 && piece !== index) {
      correctPositions.push(piece);
    }
  });
  
  if (correctPositions.length > 0) {
    const randomPiece = correctPositions[Math.floor(Math.random() * correctPositions.length)];
    const currentIndex = puzzlePieces.indexOf(randomPiece);
    const correctIndex = randomPiece;
    
    const canMoveCurrent = isValidMove(puzzlePieces, currentIndex, difficulty);
    const canMoveCorrect = isValidMove(puzzlePieces, correctIndex, difficulty);
    
    if (canMoveCurrent) {
      gameState.selectedPiece = currentIndex;
      gameState.hintsUsed++;
      renderPuzzle();
    } else if (canMoveCorrect) {
      gameState.selectedPiece = correctIndex;
      gameState.hintsUsed++;
      renderPuzzle();
    }
  }
}

function resetGame() {
  startGame();
}

function goHome() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }
  showPage('home-page');
}

function playAgain() {
  startGame();
}

function shareScore() {
  const image = stoneCarvingImages[gameState.currentImageIndex];
  const shareText = `我在石刻拼图大师中完成了${image.name}的${gameState.difficulty}x${gameState.difficulty}拼图！用时${formatTime(gameState.time)}，${gameState.moves}步，获得${gameState.stars}星评价！`;
  
  if (navigator.share) {
    navigator.share({
      title: '石刻拼图大师',
      text: shareText
    });
  } else {
    navigator.clipboard.writeText(shareText);
    alert('分享链接已复制到剪贴板！');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.difficulty-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.difficulty-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      gameState.difficulty = parseInt(card.dataset.difficulty);
    });
  });
  
  document.querySelectorAll('.image-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.image-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      gameState.currentImageIndex = parseInt(card.dataset.image);
    });
  });
  
  document.getElementById('start-game-btn').addEventListener('click', startGame);
  
  document.getElementById('home-btn').addEventListener('click', goHome);
  document.getElementById('complete-home-btn').addEventListener('click', goHome);
  document.getElementById('back-home-btn').addEventListener('click', goHome);
  
  document.getElementById('view-original-btn').addEventListener('click', () => {
    document.getElementById('original-modal').classList.add('show');
  });
  
  document.getElementById('close-modal-btn').addEventListener('click', () => {
    document.getElementById('original-modal').classList.remove('show');
  });
  
  document.getElementById('hint-btn').addEventListener('click', useHint);
  document.getElementById('reset-btn').addEventListener('click', resetGame);
  
  document.getElementById('play-again-btn').addEventListener('click', playAgain);
  document.getElementById('share-btn').addEventListener('click', shareScore);
  
  document.getElementById('original-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('original-modal')) {
      document.getElementById('original-modal').classList.remove('show');
    }
  });
});