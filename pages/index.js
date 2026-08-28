import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <Head>
        <title>Himmels' Fall</title>
        <link rel="icon" href="/logo_header.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com"></link>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin></link>
        <link href="https://fonts.googleapis.com/css2?family=Kodchasan:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,200;1,300;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet"></link>
      </Head>
      <div className="fixed w-full h-full">
        <img className="absolute z-0 object-cover object-bottom w-full h-full opacity-50" src="/coming_soon/bg_awan.jpg" />
        <div className="absolute z-20 bg-black opacity-30 w-full h-1/2 rounded-b-[4rem]"></div>
        <img className="absolute z-10 object-cover object-bottom w-full h-1/2 rounded-b-[4rem]" src="/bg_building.png" />
        <div className="relative z-30 flex flex-col items-center justify-center w-full h-1/2">
          <img className="relative z-30 justify-center w-11/12 md:w-[70%]" src="/coming_soon/logo_abu.png" />
        </div>
        <div className="absolute z-10 w-full py-8">
          <p className="px-5 text-2xl font-black text-center lg:px-10">
            WHAT IS PROJECT: HIMMELS’ FALL?
          </p>
          <p className="items-center py-5 text-lg text-center lg:px-96 px-7">
            Project: Himmels’ Fall is the story of the 10010 generative NFT arts of different race on Solana blockchain.
            Every NFT is unique with 10 difference parameter made from 400+ beautiful hand drawn traits in 5 races.
          </p>
          {/* <p className="text-lg font-bold text-center text-red-500">
            THIS PROJECT IS COOMING SOON
          </p> */}
          <div className="w-full flex justify-center">
            <Link href={'/home'} className="px-4 py-2 bg-header text-white rounded-full duration-200 hover:scale-110">GET STARTED</Link>
          </div>
          <p className="px-2 py-0 text-lg text-center lg:px-10 lg:pt-5">
            For more informations, you can join us on :
          </p>
          <div className="flex justify-center py-1 lg:py-5">
            <a href="https://twitter.com/himmelsfall_nft" target="_blank" className="inline-flex items-center px-4 py-2 transition bg-gray-400 rounded-full duration-50 group hover:bg-gray-700" >
              <img className="px-1 group-hover:hidden" src="/coming_soon/twitter.svg" />
              <img className="hidden px-1 group-hover:inline" src="/coming_soon/colored_twitter.svg" />
              <span className="transition duration-100 group-hover:text-twitter-color text-gray">Twitter</span>
            </a>
            <p className="inline-flex px-2 py-2">or</p>
            <a href="https://discord.gg/BdyEQzSZ" target="_blank" className="inline-flex items-center px-4 py-2 transition bg-gray-400 rounded-full duration-50 group hover:bg-gray-700">
              <img className="px-1 group-hover:hidden" src="/coming_soon/discord.svg" />
              <img className="hidden px-1 group-hover:inline" src="/coming_soon/colored_discord.svg" />
              <span className="transition duration-100 group-hover:text-discord-color text-gray">Discord</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}