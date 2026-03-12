// import './list.css'
import Delete from '../assets/delete.svg'
import Pause from '../assets/pause.svg'
import Done from '../assets/done.svg'

function TodoItem({text,onDone,onLater,onDelete}) {

  return (
    <div className='list'>
      <p>{text}</p>

      <div>
        <button onClick={onDone}><img src={Done} className='image' alt='Done'/></button>
        <button onClick={onDelete}><img src={Delete} className='image' alt='Delete'/></button>
        <button onClick={onLater}><img src={Pause} className='image' alt='Pause'/></button>
      </div>
    </div>
  )
}

export default TodoItem;