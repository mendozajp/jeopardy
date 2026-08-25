
// players is kind of a standalone topic that is dictated at the start of a presentation. 
// You'll want to ask a user how many players there are and to enter their names right away. 
// Then those players and values will be maintained the entire length of the game

export interface Player {
    PlayerName: string
    Score: number
}


const createPlayer = (playerName: string): Player => ({
  PlayerName: playerName,
  Score: 0  
})

