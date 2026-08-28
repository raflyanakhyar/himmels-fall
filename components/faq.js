import { motion } from "framer-motion";
import React, { useState } from 'react'

export default function FAQ() {
  const [FAQ, setFAQ] = useState([
    {
      id: 0,
      question: "HOW MUCH PRICE OF EACH NFT ?",
      answer: "1 SOL, but you not just get a NFT art, you also get more benefit from that art, see on Perks section for more detail.",
      view: false,
    },
    {
      id: 1,
      question: "HOW DO I BUY HIMMELS FALL NFT ?",
      answer: "First, you must connect your Phantom Wallet to this website, scroll to the top and click  “MINT” button. ",
      view: false,
    },
    {
      id: 2,
      question: "HOW MANY MINTABLES NFT ARE THERE ?",
      answer: "7,777 NFTs",
      view: false,
    },
    {
      id: 3,
      question: "WHAT ELSE SHOULD I KNOW ABOUT THE HIMMELS FALL ?",
      answer: "If you want to know more about PROJECT:  HIMMELS” FALL, better you join our discord",
      view: false,
    },
  ])

  const expand = (i) => {
    let temp = [...FAQ]
    temp[i].view = !temp[i].view
    setFAQ([...temp])
  }

  return (
    <div id="faq" className="flex flex-col justify-center items-center py-[6rem]">
      <div className="w-3/5 text-3xl font-bold text-faq">FREQUENTLY ASKED QUESTIONS</div>
      <div className="flex flex-col w-3/5">
        {FAQ.map((faq, i) => (
          <motion.div className="w-full" key={i}
            initial="hidden"
            whileInView="visible"
            variants={{
              visible: { opacity: [0, 1], scale: [0, 1], x: [-600, 0] },
              hidden: { opacity: 0, scale: 0 }
            }}
            transition={{
              duration: 1,
              delay: 0.1
            }}
          >
            <button onClick={() => { expand(faq.id) }} className={"flex mt-4 w-full pr-5 bg-faq items-center " + (faq.view ? "rounded-t-md" : "rounded-md")}>
              <div className={"w-[0.9%] h-[4.3rem] bg-answer " + (faq.view ? "rounded-tl-md" : "rounded-l-md")}></div>
              <div className="pl-8 text-white text-left font-extralight w-[97%]">{faq.question}</div>
              <img className={"w-[2%] " + (faq.view && "rotate-180")} src="/faq/triangle.svg" 
              />
            </button>
            {faq.view && <div className="items-center py-4 pl-10 text-left text-white bg-answer rounded-b-md font-extralight">{faq.answer}</div>}
          </motion.div>
        ))}
      </div>
    </div >
  )
}