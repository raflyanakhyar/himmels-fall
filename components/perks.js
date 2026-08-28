import { motion } from "framer-motion";

export default function Perks() {

  const perks = [
    {
      position: "end",
      title: "Exclusive Artwork",
      desc: "All Himmels’ Fall NFTs are unique, there is only 1/1  each NFT",
      img: "/perks/artwork.svg",
      bg: "black",
    },
    {
      position: "start",
      title: "Himmels Fall’s Foundations",
      desc: "Owned and run by our community. Almost all of profits go to  foundations.",
      img: "/perks/house.svg",
      bg: "gray",
    },
    {
      position: "end",
      title: "Himmels Land",
      desc: "Fantasy place in metaverse for next level social interaction, only holders can enter.",
      img: "/perks/land.svg",
      bg: "gray",
    },
    {
      position: "start",
      title: "Himmels Digital Gallery",
      desc: "This gallery is a place for arts from fanart, our nft, or others nft project that partnership with us. ",
      img: "/perks/gallery.svg",
      bg: "black",
    },
    {
      position: "end",
      title: "Real Event",
      desc: "One day we will launch first real event in this world for tell people about our noble missions.",
      img: "/perks/earth.svg",
      bg: "black",
    },
    {
      position: "start",
      title: "Exclusive Merchandise",
      desc: "Express if you are part of Project: Himmels’ Fall !! Limited edition hoodie, t-shirt, and other cool stuff.",
      img: "/perks/merchandise.svg",
      bg: "gray",
    },
  ]

  return (
    <div id="perks" className="relative h-auto">
      <img className="absolute z-0 object-cover w-full h-full opacity-20" src="/perks/bg_dollar.png" />
      <div className="relative z-10 flex flex-row items-center justify-around pt-[5rem] pb-[4rem] h-full w-full">
        <div className="flex items-center justify-end relative w-[45%] h-full">
          <div className="relative bg-white w-3/4 ">
            <img className="w-full opacity-70" src="/perks/bgperks.png" />
          </div>
          <div className="flex flex-col justify-center items-center opacity-80 absolute z-20 text-center h-full w-3/4">
            <p className="text-7xl text-white font-bold">WHY JOIN </p>
            <p className="text-[18rem] leading-[15rem] text-white font-medium">US</p>
          </div>
        </div>
        <div className="flex flex-col h-full w-[45%] justify-evenly">
              <div className="flex flex-col w-3/4 justify-center py-5">
                <p className="text-5xl font-bold">Our mission</p>
              </div>
              <div className="flex flex-col w-3/4 justify-center">
                <p className="font-light text-justify">Project Himmels’ Fall is a “from community, for community” project. All we are doing it’s for the community. This project will
                  <a className="font-bold"> focus to the story of Himmels’ Fall,</a> we will make something that can deliver our story to community and outside, maybe light novel, comic, animation, or game it all depends to the community later.</p>
              </div>
              <div className="flex flex-col w-3/4 justify-center py-5">
                <p className="font-light text-justify">Not just only make good for community, we have think more further than that. We want this project and the community have impact to the real world. This world have so many problem, but we will focus solve one of all that, we chose the big one 
                  <a className="font-bold"> Climate Change</a>. Hope we together can make this problem better.</p>
              </div>
              <div className="flex flex-col w-3/4 justify-center">
                <p className="text-xl font-bold">Your perks if you join us :</p>
              </div>
        </div>
      </div>
      
      <div class="relative z-10 grid grid-cols-2 gap-y-8 gap-x-16 place-content-center pb-[5rem]">
      {perks.map((p) => (
        <motion.div className={"flex flex-row justify-center items-center w-[71%] rounded-[2rem] p-3 " + (p.position == "end" ? "place-self-end " : "place-self-start ") + (p.bg == "gray" ? "bg-perks-card text-black" : "bg-black text-white")}
          whileHover={{ scale: 1.1}}
        >
          <div className="flex w-[15%] justify-center items-center px-2">
            <img className="w-[90%]" src={p.img}/>
          </div>
          <div className="w-[85%] h-3/4 px-2">
            <p className="text-lg font-semibold">{p.title}</p>
            <p className={"text-sm " + (p.bg == "gray" ? "font-light" : "font-extralight")}>{p.desc}</p>
          </div>
        </motion.div>
      ))
      }
      </div>
    </div>
  )
}