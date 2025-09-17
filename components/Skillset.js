import React from 'react'
import Card from './card/Card'

function Skillset() {
  return (
    <div className='flex flex-col items-center justify-start min-h-screen p-4 sm:p-6'>

        {/* Title */}
        <span className='text-4xl sm:text-5xl md:text-6xl font-extrabold text-center mt-8 mb-6'>
          Skillset
        </span>

        {/* Cards */}
        <div className="
            max-w-screen-xl mx-auto
            flex flex-col items-center gap-6
            xl:grid xl:grid-cols-3 xl:gap-8 xl:justify-center
            w-full
        ">
          <Card title="Card One" content="This is the first card." />
          <Card title="Card Two" content="This is the second card with custom content." />
          <Card title="Card Three" content="Another card with different text." />
          <Card title="Card Four" content="Extra card to test wrapping." />
        </div>
    </div>
  )
}

export default Skillset
