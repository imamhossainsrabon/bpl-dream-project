import React, { use, useState } from "react";
import AvailablePlayer from "../AvailablePlayer/AvailablePlayer";

const Players = ({ playersPromise, coins, setCoins }) => {
  const [isSelected, setIsSelected] = useState("available");
  const [playerSelected, setPlayerSelected] = useState("true");
  const players = use(playersPromise);

  return (
    <div className="cus-container">
      
      <div className=" flex flex-col justify-between gap-8 items-center mt-[88px] ">
        {/* Header */}
        <div className=" flex justify-between w-full">
          
          {isSelected === 'available' && <h3 className="font-bold text-[28px] leading-[100%] tracking-[0%] text-[#131313]">
            Available Players
          </h3>}

          {isSelected === 'selected' && <h3 className="font-bold text-[28px] leading-[100%] tracking-[0%] text-[#131313]">
            Selected Player (4/{`${players.length}`})
          </h3>}
          <div className="">
            <button
             onClick={()=> setIsSelected('available')}
             className={`px-[30px] py-[14px] cursor-pointer ${isSelected === 'available' && 'bg-[#E7FE29] font-bold'}  text-[#131313]  text-[16px] leading-[100%] tracking-[0%] rounded-tl-[16px] rounded-bl-[16px]`}>
              Available
            </button>
            <button
            onClick={()=> setIsSelected('selected')}
            className={`${isSelected === 'selected' && 'bg-[#E7FE29] font-bold'} cursor-pointer  rounded-tr-[16px] rounded-br-[16px] px-[30px] py-[14px] text-[16px] leading-[100%] tracking-[0%]`}>
              Selected (0)
            </button>
            
          </div>
        </div>

        {/* Available Player */}
        {isSelected === 'available' && <AvailablePlayer playerSelected={playerSelected} setPlayerSelected={setPlayerSelected} coins={coins} setCoins={setCoins} players={players} />}

        {/* Selected Players */}
        {isSelected === 'selected' && <div className=" flex justify-between gap-8 items-center mt-[88px] ">
          Selected Player
        </div>}
      </div>
    </div>
  );
};

export default Players;
