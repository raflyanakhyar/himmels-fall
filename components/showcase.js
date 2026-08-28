import React, { useState, useEffect } from 'react'

export default function Showcase() {
  const nfts = [4, 0, 3, 2, 1]
  const [NFT, setNFT] = useState(nfts)
  let prev_i = -1
  let i = -1

  const randomize = () => {
    while (nfts.length < 5) {
      let n = Math.floor(Math.random() * 5)
      if (nfts.indexOf(n) == -1) nfts.push(n)
    }
  }

  useEffect(() => {
    const intervalId = setInterval(() => {
      randomize()
      prev_i = i
      while (i == prev_i) { i = Math.floor(Math.random() * 4) }
      nfts[i] = nfts.pop()
      setNFT([...nfts])
    }, 500)
    return () => clearInterval(intervalId)
  }, [])

  return (
    <div className="flex flex-row w-full justify-between items-center px-[6.5rem] h-[27rem] bg-showcase">
      {NFT.map((nft, i) => (
        <div key={i} className="w-[24%]">
          <img className="object-contain rounded-[3rem]" src={"/nft/" + nft + ".png"} />
        </div>
      ))}
    </div>
  )
}