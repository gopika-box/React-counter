import React from 'react'

function Job(props) {
  return (
    <div>
        <h2>{props.c_name}</h2>
    <h2>{props.sal}</h2>
    <h2>{props.pos}</h2>
    </div>
    
  );
}

export default Job