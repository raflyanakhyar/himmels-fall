import React, { useState, useEffect } from 'react'
import Head from "next/head";
import Footer from "../components/footer";
import { useRouter } from 'next/router'

export default function HowToMint() {
    const router = useRouter()

    const [walletAddress, setWalletAddress] = useState(null)

  const walletConnected = async () => {
    try {
      const { solana } = window
      if (solana && solana.isPhantom) {
        const response = await solana.connect({ onlyIfTrusted: true })
        setWalletAddress(response.publicKey.toString())
      }
      else alert('Solana object not found! Get a Phantom Wallet👻')
    } catch (error) {
      console.log(error)
    }
  }

  const connectWallet = async () => {
    const { solana } = window
    if (solana) {
      const response = await solana.connect()
      setWalletAddress(response.publicKey.toString())
    }
  }

  useEffect(() => {
    const onLoad = async () => {
      await walletConnected()
    }
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])
  
    return (
      <>
        <Head>
          <title>Himmels' Fall</title>
          <link rel="icon" href="/logo_header.png" />
          <link rel="preconnect" href="https://fonts.googleapis.com"></link>
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin></link>
          <link href="https://fonts.googleapis.com/css2?family=Kodchasan:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,200;1,300;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet"></link>
        </Head>

        <div id="navbar" className="w-full bg-header h-[9vh]">
        <div className="flex items-center justify-between h-full pr-5">
          <button onClick={()=>(router.push('home'))} className="w-1/6">
            <img className="object-contain w-full" src="/navbar/logo_navbar.svg" />
          </button>
          <div className="flex justify-between w-1/3 text-center">
            <button onClick={()=>(router.push('home#lore'))} className="text-white hover:text-gray-400 ">
                <p>Lore</p>
            </button>
            <button onClick={()=>(router.push('home#races'))} className="text-white hover:text-gray-400 ">
                <p>Races</p>
            </button>
            <button onClick={()=>(router.push('home#perks'))} className="text-white hover:text-gray-400 ">
                <p>Perks</p>
            </button>
            <button onClick={()=>(router.push('home#roadMap'))} className="text-white hover:text-gray-400 ">
                <p>Road Map</p>
            </button>
            <button onClick={()=>(router.push('home#faq'))} className="text-white hover:text-gray-400 ">
                <p>FAQ</p>
            </button>
          </div>
          <div className="w-1/4"></div>
          <div className="w-1/6">
            <div className="flex items-center justify-between">
              <a href="https://twitter.com/himmelsfall_nft" target="_blank">
                <img className="object-contain w-4/5" src="/navbar/twitter_navbar.svg" />
              </a>
              <a href="https://discord.gg/BdyEQzSZ" target="_blank">
                <img className="object-contain w-4/5" src="/navbar/discord_navbar.svg" />
              </a>
              <button onClick={connectWallet} className="px-6 w-[8rem] py-1 text-lg font-medium bg-white rounded-full">{walletAddress ? walletAddress.substring(0,3)+"..."+walletAddress.substring(walletAddress.length-3,walletAddress.length): 'Connect'}</button>
            </div>
          </div>
        </div>
      </div>

            <div className="flex flex-col justify-center items-center py-20">
                <div className="w-1/2">
                    <p className="text-5xl font-bold">How to mint?</p>
                    <p className="text-lg py-5">You must use Phantom. All 10010 Himmels' Fall NFT are stored as tokens on the Solana-Blockchain,
                       and you must use SOL (Solana) to mint</p>
                    <ul className="list-outside list-disc text-lg">
                        <li className="pt-5">Install the Phantom browser extension from the <a className="underline" href="https://phantom.app/download" target="_blank">Phantom Website.</a></li>
                        <li className="py-3">Click the ‘connect’ button and sign in with your Phantom wallet through the browser extension.</li>
                        <li className="">Go to our <a className="underline" href="/mint" target="_blank">Minting Page.</a></li>
                        <li className="py-3">Choose how many NFT you want to mint (max. 5 NFT pr. address).</li>
                        <li>Confirm the transaction and remember to use the required and recommended SOL gas fees, so you won't lose your transaction!</li>
                        <li className="py-3">You have now acquired your first Himmels' Fall NFT and you are now able to view it on our Official Himmels' Fall Magic Eden.</li>
                    </ul>
                </div>
                <div className="w-1/2 py-10">
                    <p className="text-xl font-semibold">Minting must from desktop, because phantom wallet not available in mobile app</p>
                </div>
            </div>
        <Footer/>



    </>
  );
}