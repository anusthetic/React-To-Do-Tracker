import './list.css'
import Resume from '../assets/resume.svg'
import Delete from '../assets/delete.svg'

function DoLater({text,onNow,onDelete}){
  return (
    <div className='list'>
      <p>{text}</p>

      <div>
        <button onClick={onNow}><img src={Resume} className='image' alt='Resume'/></button>
        <button onClick={onDelete}><img src={Delete} className='image' alt='Delete'/></button>
      </div>
    </div>
  );
}

export default DoLater;