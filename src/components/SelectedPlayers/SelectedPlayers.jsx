import React from 'react';
import { MdDelete } from 'react-icons/md';
import { toast } from 'react-toastify';

const SelectedPlayers = ({selectedPlayer, setSelectedPlayer , coins, setCoins}) => {
    console.log(selectedPlayer);
    const handleDelete =(deletedPlayer)=>{
        const filteredPlayers = selectedPlayer.filter(filterPlayer=> filterPlayer.name != deletedPlayer.name)
        setSelectedPlayer(filteredPlayers)
        setCoins(coins + deletedPlayer.price)
        toast.error(`${deletedPlayer.name} is cancelled successfully`)
    }
    return (
        <div className='w-full space-y-6'>
                {
                    selectedPlayer.map((player, i)=> (
                        <div key={i} className='flex justify-between items-center border-[1px] border-[solid] border-[#1313131A] rounded-[16px] p-[24px] '>
                            <div className='flex items-center gap-6'>
                                <img  className='w-[80px] h-auto rounded-4xl border' src={player.image} alt={player.name} />
                                <div >
                                    <p>{player.name}</p>
                                    <p>{player.battingStyle}</p>
                                </div>                              
                            </div>
                            <button className='btn' onClick={()=> handleDelete(player)}>
                                <MdDelete className='text-red-500' />
                            </button>
                        </div>
                    ))
                }
        </div>
    );
};

export default SelectedPlayers;