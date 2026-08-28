import { motion } from "framer-motion";

export default function Description() {
  return (
    <div id="desc" className="relative h-[91vh]">
      <motion.img className="absolute z-0 object-cover object-bottom w-full h-full opacity-20" src="/bg_building.png"
        initial={{ opacity:0.5}}
        animate= {{opacity:0.2}}
        transition={{
          ease: "easeOut",
          duration: 2
        }}
      />
      <div className="relative z-10 flex flex-row justify-between w-full h-full">
        <div className="flex items-end w-[55%] h-full">
          <motion.img className="object-contain object-bottom w-full h-[90%]" src="/description/char.png"
               initial={{ opacity: 0 }}
               whileInView={{ 
                 opacity: 1,
                 x: [-50, 0]
                }}
               transition={{
                ease: "easeOut",
                 duration: 2
               }}
          />
        </div>
        <div className="flex justify-center w-[32%] mr-[11.5%]">
          <motion.div className="flex flex-col justify-center h-full"
            initial={{ opacity: 0 }}
            whileInView={{ 
              opacity: 1,
              x: [50, 0]
             }}
            transition={{
              ease: "easeOut",
              duration: 2
            }}
          >
            <div className="text-[2.5rem] leading-tight font-extrabold">
              THE FALLEN OF THE HEAVENS LAND
            </div>
            <div className="py-3 font-medium leading-snug text-justify">
              Project: Himmels’ Fall is the story of the 10010 generative NFT arts of different race on Solana blockchain. Every NFT is unique with 10 difference parameter made from 400+ beautiful hand drawn traits in 5 races.
            </div>
            <div className="font-medium leading-snug text-justify">
              Almost all secondary market royalties are returned directly into PROJECT: HIMMELS’ FALL community vaults, where holders have influence on what the funds will be spent on.
            </div>
            <div className="flex justify-between w-full py-5">
              <motion.a className="w-[48%] rounded-full py-3 bg-white border font-bold text-xl border-black text-center" href="https://discord.gg/BdyEQzSZ" target="_blank"
                whileHover={{ scale: 1.15}}
              >Discord</motion.a>
              <motion.a href="/mint" className="w-[48%] rounded-full py-3 bg-header font-semibold text-white text-xl text-center"
                whileHover={{ scale: 1.15}}
              >MINT</motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}