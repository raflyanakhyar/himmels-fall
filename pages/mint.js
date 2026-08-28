import Head from "next/head";
import React, { useState } from 'react'


export default function Mint() {
  const [amount, setAmount] = useState(1)

  return (
    <>
      <Head>
        <title>Himmels' Fall</title>
        <link rel="icon" href="/logo_header.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com"></link>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin></link>
        <link href="https://fonts.googleapis.com/css2?family=Kodchasan:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,200;1,300;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet"></link>
      </Head>
      <img className="absolute z-0 object-cover w-full h-full opacity-30" src="/bg_building.png" />
      <a href="/home" className="absolute z-20 bg-backmint bg-opacity-20 w-12 pb-2 rounded-br-[2.5rem]">
        <img className="w-[85%]" src="/mint/backmint.png"/>
      </a>
      <div className="relative z-10 h-screen w-full flex flex-col items-center justify-center">
        <img className="w-[49rem] mb-5" src="/mint/logo_mint.svg" />
        <div className="items-center bg-mint justify-center w-[53rem] h-[30rem] rounded-[2.5rem]">
          <div className="flex flex-col items-center h-full w-full">
            <div className="bg-tittlemint w-[72%] pt-2 pb-3 mt-[0.3rem] rounded-b-[2.5rem]">
              <p className="text-white text-center text-[2rem] font-semibold">MINT A HIMMELS’ FALL NFT(s)</p>
            </div>
            <div className="flex flex-row w-full h-full items-center justify-evenly">
              <img className="w-[38%] h-4/5 rounded-3xl object-cover" src="/mint/sample.png" />
              <div className="flex flex-col divide-y w-[42%] h-4/5">
                <div className="h-[40%]">
                  <p className="text-white underline text-[1.7rem] pb-3">Information</p>
                  <ul className="list-inside list-disc text-white text-xl font-extralight">
                    <li>All 10010 NFT are unique (1 of 1)</li>
                    <li>Max mint per wallet is 5</li>
                  </ul>
                </div>
                <div className="flex flex-row justify-between items-center h-[25%]">
                  <div className="flex flex-row w-[45%] justify-between">
                    <button onClick={() => { amount > 1 && setAmount(amount - 1) }} className="w-10 h-10 bg-white rounded-full font-semibold text-3xl pb-1"> - </button>
                    <p className="text-4xl text-white">{amount}</p>
                    <button onClick={() => { amount < 5 && setAmount(amount + 1) }} className="w-10 h-10 bg-white rounded-full font-semibold text-3xl pb-1"> + </button>
                  </div>
                  <button onClick={() => { setAmount(5) }} className="w-1/4 h-10 font-semibold bg-white rounded-xl text-xl">MAX</button>
                </div>
                <div className="flex flex-col h-[35%] justify-between">
                  <p className="text-white text-lg mt-3">PRICE: {(0.7 * amount).toFixed(1)} SOL</p>
                  <div className="flex flex-row justify-between items-center">
                    <button className="w-[80%] h-[3.3rem] bg-buttonmint rounded-full text-white font-bold text-[1.7rem]">MINT</button>
                    <a href="/howtomint" className="w-[3.3rem] h-[3.3rem] bg-white pt-[0.35rem] rounded-full text-[1.7rem] font-semibold text-center">?</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}