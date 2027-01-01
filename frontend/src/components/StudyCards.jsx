import { useState } from 'react';
import StudyStatus from './StudyStatus';
import StudyStats from './StudyStats';
import './StudyCards.css'

function StudyCard({ name, color = 'white', status, time, frequency }) {

    const [expanded, setExpanded] = useState(false);

    return (
        <div className="study-card"
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}>
            <h2 style= {{ color }}>{name}</h2>
            <StudyStatus status= {status} />
            

            <div className={`study-details ${expanded ? 'expanded' : ''}`}>
                <div className={'study-details-inner'}>
                    <StudyStats time= {time} frequency={frequency}/>
                    <button className='start'> Começar a estudar </button>
                </div>

            </div>
        </div>
    )
}

export default StudyCard;