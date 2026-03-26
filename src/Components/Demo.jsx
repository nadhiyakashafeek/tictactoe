import React, { useState } from 'react'





function Demo() {
    const [board, setboard] = useState(Array(9).fill(null))
    const [isXTurn, setisXTurn] = useState(true)

    const winningCombination = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [1, 4, 8],
        [2, 4, 6]

    ]
    function getWinner(square) {
        for (let combination of winningCombination) {
            const [a, b, c] = combination;

            if (
                square[a] &&
                square[a] == square[b] &&
                square[a] == square[c]
            )

                return square[a]
        }

        return null


    }

    function handleSquareClick(index) {
        if (board[index] || getWinner(board)) { //to check if squares are empty or already won
            return;
        }

        const updatedBoard = [...board]

        updatedBoard[index] = isXTurn ? 'X' : 'O'
        setboard[updatedBoard]
        setisXTurn[!isXTurn]

    }

    function getGameStatus(){
        const winner = getWinner(board)

        if(winner) {
            return ` winner is ${winner}`
        }

        if(board.every((squares)=>squares!==null)){
            return `its a draw`
        }

        return `Next player is ${isXTurn? 'X':'O'}`
    

    }

    function resetGames(){
        setboard(Array(9).fill(null)   

        )
    }
    return (
        <div className='min-h-screen bg-emerald-200 flex items-center justify-center'>
            <div className='w-full max-w-100 mx-5'>
                <h1 className='text-5xl font-semibold text-white mb-8 text-center'>
                    X O X
                </h1>

                <div className={`text-center  mb-6 ${getWinner(board) ? "text-4xl font-bold text-green-400 animate-bounce" : "text-2xl text-white"} `}>
                    {getGameStatus()}
                </div>

                <div className='grid grid-cols-3 gap-1 rounded-xl overflow-hidden mb-6'>
                    {board.map((squares, index) => (
                        <button key={index} onClick={() => handleSquareClick(index)} className={`h-32 w-full text-4xl text-amber-50
bg-teal-700 rounded-xl hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200 font-light`}>
                            {squares}
                        </button>
                    ))}
                </div>

                <button
                    onClick={resetGames}
                    className='w-full py-3 text-4xl text-white border rounded-xl hover:bg-gray-100 hover:text-gray-800 transition-colors duration-200'
                >
                    New Game
                </button>
            </div>
        </div>
    )
}

export default Demo
