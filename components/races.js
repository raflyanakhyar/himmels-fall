import React, { useState } from 'react'

export default function Races() {
  const [current, setCurrent] = useState("HUMAN")

  const [races, setRaces] = useState({
    HUMAN: {
      logo: "/races/HUMAN.png",
      preview: "/nft/4.png",
      supplies: 5000,
      desc: "Human just like human usually. There nothing special on this race physically. But human have the most balance power, human didn’t have specific wekness like other races. The most interesting of this race is the power of willingness, human can afford every they want on this own way.",
    },
    FISHMAN: {
      logo: "/races/FISHMAN.png",
      preview: "/nft/3.png",
      supplies: 2000,
      desc: "Fishman love water so much, but they can live without water at all. Even so they still can breathe in the water too like a fish. They have uniqe skin color, ears, and eyes. Fishman so weak with fire, they can get injury three times worster than other races. Just some fishman have water bending power.",
    },
    BEASTMAN: {
      logo: "/races/BEASTMAN.png",
      preview: "/nft/0.png",
      supplies: 2000,
      desc: "Beastman is the real beast on this land. They have lot of beast animal types like as lion, dog, tiger, and others. Beastman have huge strenght, some Beastman can break the rock with a punch. But they didn’t like water. Only a few types of Beastman have no problem with water.",
    },
    BIRDMAN: {
      logo: "/races/BIRDMAN.png",
      preview: "/nft/2.png",
      supplies: 750,
      desc: "Birdman is a unique one, they only have small populations. They have a pair of wings on their back. Birdman love eating fish dishes.  They can fly on every types of weather without problems. Because birdman have techonology to handle that. They can manipulate wind like is a part of their body.",
    },
    ELF: {
      logo: "/races/ELF.png",
      preview: "/nft/1.png",
      supplies: 250,
      desc: "Elf is very different with other races, this race originally not from this land. But they are been there from long time ago. Elf like a god, they can talk with nature and control that. They can make a seed become a three just a minute with their power. Elf can use their nature power to heal living creatures. They are special.",
    }
  })

  return (
    <div id="races" className="flex flex-col items-center h-[69rem] w-full py-20 bg-ras">
      <div>
        <p className="text-white text-[2.4rem] font-bold">HIMMELS' RACES</p>
      </div>
      <p className="text-white w-[47%] text-center text-sm font-extralight pt-4 pb-10">In this land, Himmels’ have 5 different race that is Human, Fishman, Beastman, Birdman, and Elf. Every single race have there own uniqueness. Where that is not just physicall uniqueness. And the populations of every races is different.</p>
      <div className="flex flex-col w-[72%]">
        <div className="flex flex-row w-full">
          <button onClick={() => { setCurrent("HUMAN") }} className={"py-4 text-[1.4rem] w-1/5  border border-black text-center " + (current == "HUMAN" ? "bg-ras-human text-white" : "bg-ras-tab border")}>Human</button>
          <button onClick={() => { setCurrent("FISHMAN") }} className={"py-4 text-[1.4rem] w-1/5 border border-black text-center " + (current == "FISHMAN" ? "bg-ras-fishman text-white" : "bg-ras-tab border")}>Fishman</button>
          <button onClick={() => { setCurrent("BEASTMAN") }} className={"py-4 text-[1.4rem] w-1/5 border border-black text-center " + (current == "BEASTMAN" ? "bg-ras-beastman text-white" : "bg-ras-tab border")}>Beastman</button>
          <button onClick={() => { setCurrent("BIRDMAN") }} className={"py-4 text-[1.4rem] w-1/5 border border-black text-center " + (current == "BIRDMAN" ? "bg-ras-birdman text-white" : "bg-ras-tab border")}>Birdman</button>
          <button onClick={() => { setCurrent("ELF") }} className={"py-4 text-[1.4rem] w-1/5 border border-black text-center " + (current == "ELF" ? "bg-ras-elf text-white" : "bg-ras-tab border")}>Elf</button>
        </div>
        <div className="flex flex-row w-full bg-white">
          <img src={races[current].preview} className=" object-cover w-[62%]" />
          <div className="w-[38%] flex flex-col bg-ras-desc items-center justify-between">
            <div className="h-[5%]"></div>
            <img className="object-cover w-full h-[35%]" src={races[current].logo} />
            <p className="text-[2.5rem]">{current}</p>
            <p className="text-center w-[72%] text-[0.91rem] leading-tight">{races[current].desc}</p>
            <p className="px-12 py-3 text-[1.35rem] font-medium bg-gray-200 rounded-full">{races[current].supplies} Supplies</p>
            <div className="h-[5%]"></div>
          </div>
        </div>
      </div>
    </div >
  )
}

