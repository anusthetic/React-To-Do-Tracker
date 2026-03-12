import './list.css'
import Delete from '../assets/delete.svg'

function Complete({text,onDelete}) {
  return (
    <div className='list'>
      <p>{text}</p>

      <div>
        <button onClick={onDelete}><img src={Delete} className='image' alt='Delete'/></button>
      </div>
    </div>
  );
}

export default Complete;