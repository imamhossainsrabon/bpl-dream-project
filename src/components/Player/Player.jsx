import React, { useState } from 'react';
import flag from '../../assets/flag.png';
import { FaFlag, FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';


const Player = ({player, coins, setCoins, selectedPlayer, setSelectedPlayer}) => {
const [isSelected, setIsSelected] = useState(false);
    const isSelectedPlayerin = selectedPlayer.some(sPlayer => sPlayer.name === player.name)
    console.log(isSelectedPlayerin, 'isSelectedPlayerin');
    const handleChoosePlayer = (player)=>{
        if(coins > player.price){
            setCoins(coins - player.price)
            setIsSelected(true)
            setSelectedPlayer([...selectedPlayer, player])
            toast.success(`${player.name} is successfully Purchased`)
        }else{
            alert('Not enough money to purchase the player')
            toast.error('Not enough money to purchase the player')
        }
    }

    const {name, country, role, price, image, rating, battingStyle, bowlingStyle } = player
    return (
        <div className='space-y-4 rounded-[16px] p-[24px] border-[1px] border-[solid] border-[#1313131A]'>
            <img className='object-cover w-full h-[240px] rounded-[16px] mb-[24px]' src={image} alt={name} />
            <div className='flex items-center gap-[10px] mb-4'>
                <FaUser />
                <h3>{name}</h3>                
            </div>
            <div className='flex justify-between'>
                <div className='flex items-center gap-1.5'>
                    <img className='[filter:opacity(0.5)]' src={flag} alt="flag" />
                    <p>{country}</p>
                </div>
                <button className='btn'>{role}</button>
            </div>
            <div className="divider"></div>
            <p className='font-bold text-[16px] leading-[100%] tracking-[0%]'>Rating : {rating}</p>
            <div className='flex justify-between items-center'>
                <p className='font-semibold text-[16px] leading-[100%] tracking-[0%] text-[#131313]'>{battingStyle}</p>
                <p>{bowlingStyle}</p>
            </div>
            <div className='flex justify-between items-center'>
                <p className='font-semibold text-[16px] leading-[100%] tracking-[0%] text-[#131313]'>${price}</p>
                <button 
                    onClick={()=> handleChoosePlayer(player)} 
                    disabled={isSelected || isSelectedPlayerin}  
                    className='btn'>
                    {isSelected ? 'Selected' : 'Choose Player'}
                </button>
            </div>
            
        </div>
    );
};

export default Player;