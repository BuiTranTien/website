let score = JSON.parse(localStorage.getItem('score')) || 
       {
        wins :0,
        loss :0,
        ties :0
      };

      updateScoreElement();
      
    
    /*
    if(score === null){
      score = {
        wins :0,
        loss :0,
        ties :0
      }
    }
      */
    
    let isAuto = false;
    let intervalId ;
    
    function autoPlay(){
      if(!isAuto){
        intervalId =   setInterval(()=>{
        const playerMove = pickComputerMove();
        playGame(playerMove);
        document.querySelector('.auto-button').innerHTML =`Stop`;
      }, 1000);
      isAuto = true;

      } else {
        clearInterval(intervalId);
        isAuto = false;
        document.querySelector('.auto-button').innerHTML=`Auto play`;

      }
      
    }

    document.querySelector('.js-rock-button')
    .addEventListener('click',() => {
      playGame('rock');
    } ); 


    document.body.addEventListener('keydown', (event)=>{
      if(event.key === 'r'){
        playGame('rock');
      }
      else if(event.key==='p'){
      playGame('paper');
      }
      else if(event.key==='s'){
        playGame('scissors');
      }
    })



    function playGame(playerMove){
      const computerMove= pickComputerMove();

     
      let result='';
      if (playerMove ==='scissors'){
        if(computerMove === 'rock'){
          result = 'You lose.'
        }
        else if(computerMove ==='paper'){
          result='You win.';
        }
        else if(computerMove ==='scissors'){
          result ='You tie.';
      }
      }

      if(playerMove === 'rock'){
        if(computerMove === 'rock'){
       result = 'Tie.'
     }
      else if(computerMove ==='paper'){
        result='You lose.';
      }
      else if(computerMove ==='scissors'){
        result ='You win.';
     }
      }

      if(playerMove==='paper'){
        if(computerMove === 'rock'){
          result = 'You win.'
        }
        else if(computerMove ==='paper'){
          result='Tie.';
        }
        else if(computerMove ==='scissors'){
          result ='You lose.';
     }
      }
      
      if(result === 'You win.'){
        score.wins +=1;
      }
      else if( result ==='You lose.'){
        score.loss +=1;
      }
      else if(result ==='Tie.'){
        score.ties +=1;
      }

      updateScoreElement();

      localStorage.setItem('score', JSON.stringify(score));
      
      document.querySelector('.js-result').innerHTML= result;
      document.querySelector('.js-moves').innerHTML=`You
      <img src="${playerMove}-emoji.png" class="move-icon">
      <img src="${computerMove}-emoji.png" class="move-icon">
      Computer`;

       
    

    }

    function updateScoreElement(){
      document.querySelector('.js-score').innerHTML = `Wins: ${score.wins}, Loss:${score.loss}, Tie:${score.ties} `;

    }
    
    function pickComputerMove(){
      let computerMove='';

      const randomNumber = Math.random();

      

      if(randomNumber >=0 && randomNumber < 1/3){
      computerMove= 'rock';
      
      }
      else if(randomNumber >= 1/3 && randomNumber < 2/3){
      computerMove= 'paper';
      }
      else if(randomNumber >=2/3 && randomNumber <1){
      computerMove= 'scissors';
      }
      
      return computerMove;
    }