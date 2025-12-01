import React from 'react'

const JavaScript = () => {
    // const data=<h1>hello world</h1>
    let name="akash"
    let login=false
  return (
    <div>
        {name}
        {login && <p>hello world</p>}
    </div>
  )
}

export default JavaScript