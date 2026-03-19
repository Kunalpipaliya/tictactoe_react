import React, { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from 'react-toastify';
const Gameboard = () => {
    const [currentPlayer, setCurrentPlayer] = useState('X')
    const [board, setBoard] = useState(['', '', '', '', '', '', '', '', ''])
    const [gameActive, setGameActive] = useState(true)
    const changePlayer = () => {
        setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }
    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]
    const clickHandler = (index) => {
        console.log(index);
        if (board[index] !== '' || !gameActive) return

        const updatedBoard = [...board]
        updatedBoard[index] = currentPlayer

        setBoard(updatedBoard)

        checkWinner(updatedBoard)

        changePlayer()
    }
    const checkWinner = (updatedBoard) => {
        for (let condition of winningConditions) {
            const [a, b, c] = condition
            if (updatedBoard[a] && updatedBoard[a] === updatedBoard[b] && updatedBoard[a] === updatedBoard[c]) {
                toast(`Player ${updatedBoard[a]} wins!`);
                setGameActive(false);
                return;
            }
        }
        if (!updatedBoard.includes('')) {
            alert("It's Draw!")
            setGameActive(false)
        }
    }
    return (
        <div>
            <ToastContainer position="top-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce} />
            <h1>Tic Tac Toe</h1>
            <Row className='w-25 m-auto'>

                {
                    board.map((item, index) => {

                        return (
                            <Col md={4} key={index}>
                                <div className="border d-flex justify-content-center align-items-center fw-bold fs-1 text-black border-1 shadow-sm bg-white" style={{ width: '100px', height: '100px' }} onClick={() => clickHandler(index)}>
                                    {item}
                                </div>
                            </Col>
                        )
                    })
                }
            </Row>
        </div>
    )
}

export default Gameboard
