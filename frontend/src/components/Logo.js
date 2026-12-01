import React from 'react'
import logo from '../assest/rameshth-logo.png'

export default function Logo({ w, h }) {
  return (
    <img
      src={logo}
      alt="Rameshth Enterprises"
      style={{ width: w, height: h, objectFit: 'contain' }}
    />
  )
}