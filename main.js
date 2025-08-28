  
        let currentPlayer = "X";
        let arr = Array(9).fill(null);

        // Player names for X and O
        const playerNames = {
            "X": "Player.1",
            "O": "Player.2"
        };

        function checkWinner() {
            // Check for horizontal, vertical, and diagonal wins
            if (
                (arr[0] !== null && arr[0] == arr[1] && arr[1] == arr[2]) || 
                (arr[3] !== null && arr[3] == arr[4] && arr[4] == arr[5]) || 
                (arr[6] !== null && arr[6] == arr[7] && arr[7] == arr[8]) || 
                (arr[0] !== null && arr[0] == arr[3] && arr[3] == arr[6]) || 
                (arr[1] !== null && arr[1] == arr[4] && arr[4] == arr[7]) || 
                (arr[2] !== null && arr[2] == arr[5] && arr[5] == arr[8]) || 
                (arr[0] !== null && arr[0] == arr[4] && arr[4] == arr[6]) || 
                (arr[2] !== null && arr[2] == arr[4] && arr[4] == arr[6])
            ) {
                // Display the winner's name
                document.getElementById("won").innerHTML = `Winner is: ${playerNames[currentPlayer]}`;
                setTimeout(resetGame, 5000); // Reset the game after a short delay
                return;
            }

            // Check for a draw (if no more empty cells left)
            if (!arr.some((e) => e === null)) {
                document.getElementById("won").innerHTML = 'It\'s a Draw!';
                setTimeout(resetGame, 5000); // Reset the game after a short delay
            }
        }

        function resetGame() {
            // Reset the game for a new round
            arr = Array(9).fill(null);
            const cells = document.querySelectorAll('.col');
            cells.forEach(cell => {
                cell.innerText = '';
            });
            document.getElementById("player-name").innerHTML = `Current Player: Player.1`; // Reset to starting player
            document.getElementById("won").innerHTML = ''; // Clear winner message
        }

        function handleClick(el) {
            const id = Number(el.id);
            
            // If the clicked cell already has a value, do nothing
            if (arr[id] !== null) return;
            
            // Update the array and display the current player's mark (X or O)
            arr[id] = currentPlayer;
            el.innerText = currentPlayer;
            
            // Show the name of the current player
            document.getElementById("player-name").innerHTML = `Current Player: ${playerNames[currentPlayer]}`;
            
            // Check if there is a winner
            checkWinner();
            
            // Switch to the next player
            currentPlayer = currentPlayer === "X" ? "O" : "X";
        }
    