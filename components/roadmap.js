export default function Roadmap() {

  const roadmap = [
    {
      stage: "1",
      desc: "The story start with 2D Himmels’ Civillians",
      explan : "Go beyond your imagination, enter the first gate of the awesome fantasy land. Start with 7,070 2D NFTs of beautiful 5 races with 500+ possible traits combinations",
      status: true,
    },
    {
      stage: "2",
      desc: "Himmels’ take action",
      explan : "The movement begins, we start to voice our missions. Himmels’ will have various steps to run the missions, that is like making merchandise, real-life event, and partnership. Every single civilian will take part in it.",
      status: false,
    },
    {
      stage: "3",
      desc: "Himmels’ creatures appereance",
      explan : "Himmels’ have cool creatures more than what you know, we will introduce to you animals, plants, monsters, and other in NFT art form.",
      status: false,
    },
    {
      stage: "4",
      desc: "It's time to bring our story to life",
      explan : "In this phase, we start developing our story to real physic stuff, maybe a novel or comics. This will be a wonderful universe.",
      status: false,
    },
    {
      stage: "5",
      desc: "Himmels’ break the boundaries !!!",
      explan : "From now, what Himmels’ will go next is depend on our civilians. Very excited to see this universe grow!!",
      status: false,
    },
  ]

  return (
    <div id="roadMap" className="flex flex-col items-center w-full h-[80rem] py-16 bg-roadmap">
      <p className="w-[70%] font-bold text-[2.4rem] underline underline-offset-4 pb-8">ROAD MAP</p>
      <div className="w-[70%] flex flex-col">
        { roadmap.map((rm) => (
        <>
          <div className="flex relative">
            <div className="absolute z-10 w-full flex flex-row">
              {rm.stage % 2 == 0 && <div className="w-[46.5%]"></div>}
              <div className="flex flex-row w-[53.5%] h-[4.3rem] bg-stage text-white items-center justify-between rounded-full">
                {rm.stage % 2 == 1 && <p className="w-[90%] text-center">{rm.desc}</p>}
                <div className="flex justify-center items-center bg-checklist w-[4.3rem] h-[4.3rem] rounded-full">
                  <div className="flex items-center justify-center bg-white w-[3.3rem] h-[3.3rem] rounded-full text-black font-semibold text-3xl">{(rm.status ? <img src="/roadmap/checklist_green.svg"></img> : rm.stage)}</div>
                </div>
                {rm.stage % 2 == 0 && <p className="w-[90%] text-center">{rm.desc}</p>}
              </div>
            </div>
            {rm.stage % 2 == 0 && <div className="w-[46.5%]"></div>}
            <div className="w-[53.5%] pt-[4.8rem] p-[1rem] relative z-0 bg-explan border-[0.5rem] border-checklist rounded-[2.1rem]">
              <p className="text-center">{rm.explan}</p>
            </div>
          </div>  
          {rm.stage != 5 && 
            <div className="flex justify-center items-center w-full">
              <img className="w-[1.5%] h-[85%]" src="/roadmap/lineroadmap.svg" />
            </div>
          }
          </>
        ))
        }
      </div>
    </div>
  )
}