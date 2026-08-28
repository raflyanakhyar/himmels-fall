export default function Team() {
  return (
    <div className="relative w-full h-[60rem] bg-team py-[4.8rem] flex items-center justify-center">
      <img className="absolute w-[82%]" src="/team/bg_pattern.png" />
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex flex-row w-[57%] justify-around">
          <div className="relative w-[41%]">
            <div className="absolute z-10 text-center bg-gradient-to-t from-team to-transparent rounded-b-[1.9rem] h-[15%] w-full bottom-0">
              <p className="text-team-name text-[1.4rem] font-bold leading-none">Apios</p>
              <p className="text-white text-sm font-extralight">Project Manager</p>
            </div>
            <img className="relative z-0 w-full rounded-[2rem]" src="/nft/0.png" />
          </div>
          <div className="relative w-[41%]">
            <div className="absolute z-10 text-center bg-gradient-to-t from-team to-transparent rounded-b-[1.9rem] h-[15%] w-full bottom-0">
              <p className="text-team-name text-[1.4rem] font-bold leading-none">Dbunz</p>
              <p className="text-white text-sm font-extralight">Illustrator</p>
            </div>
            <img className="relative z-0 w-full rounded-[2rem]" src="/nft/1.png" />
          </div>
        </div>
        <div className="text-[1.4rem] font-bold bg-white rounded-full px-8 py-2 my-5">HIMMELS’ FALL TEAM</div>
        <div className="flex flex-row w-[57%] justify-around">
          <div className="relative w-[41%]">
            <div className="absolute z-10 text-center bg-gradient-to-t from-team to-transparent rounded-b-[1.9rem] h-[15%] w-full bottom-0">
              <p className="text-team-name text-[1.4rem] font-bold leading-none">Gyo</p>
              <span className="text-white text-sm font-extralight">Full Stack <span className="line-through">& Blockchain</span> Dev</span>
            </div>
            <img className="relative z-0 w-full rounded-[2rem]" src="/nft/2.png" />
          </div>
          <div className="relative w-[41%]">
            <div className="absolute z-10 text-center bg-gradient-to-t from-team to-transparent rounded-b-[1.9rem] h-[15%] w-full bottom-0">
              <p className="text-team-name text-[1.4rem] font-bold leading-none">Araceul</p>
              <p className="text-white text-sm font-extralight">Front-end Dev</p>
            </div>
            <img className="relative z-0 w-full rounded-[2rem]" src="/nft/3.png" />
          </div>
        </div>
      </div>
    </div>
  )
}