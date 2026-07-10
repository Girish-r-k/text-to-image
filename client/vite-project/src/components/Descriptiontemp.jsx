import React from 'react'
import { assets } from '../assets/assets'

const Descriptiontemp = () => {
  return (
    <div>
      <div className='flex flex-col items-center justify-center my-24 p-6 md:px-28'>
        <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>
          Create AI Images
        </h1>
        <p className='text-gray-500 mb-8'>
          Turn your imagination into visuals
        </p>
      </div>

      <div className='flex flex-col gap-5 md:gap-14 md:flex-row item-center'>
        <img
          src={assets.sample_img_1}
          className='w-80 xl:w-96 rounded-lg'
          alt=''
        />

        <div>
          <h2 className='text-3xl font-medium max-w-lg mb-4'>Introducing the AI-Powered text to image generator</h2>

          <p className='text-gray-600 mb-4'>
            Easily bring your ideas to life with the AI image generator.
            Whether you need stunning visuals or unique imagery, this tool
            transforms your text into eye-catching images with just a few clicks.
          </p>

          <p className='text-gray-600'>
            Easily bring your ideas to life with our free AI image generator.
            Whether you need stunning visuals or unique imagery, this tool
            transforms your text into eye-catching images with just a few clicks.
          </p>

          <p>
            Simply type in a text prompt and this tool will generate
            high-quality images in seconds.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Descriptiontemp