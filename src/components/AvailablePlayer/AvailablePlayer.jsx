import React from 'react';
import Player from '../Player/Player';

const AvailablePlayer = ({players,coins, setCoins, playerSelected, setPlayerSelected}) => {
    console.log(players);
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {
                players.map((player, i)=> <Player playerSelected={playerSelected} setPlayerSelected={setPlayerSelected} coins={coins} setCoins={setCoins} key={i} player={player} />)
            }
        </div>
    );
};

export default AvailablePlayer;