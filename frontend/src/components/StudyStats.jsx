function StudyStats({ time, frequency }) {

    return (

        <div className='study-stats'>

            <div className='stat'>
                <span className='stat-title'> Tempo de estudo: </span>
                <span className='stat-value'> {time} </span>
            </div>

            <div className='stat'>
                <span className='stat-title'> Frequência: </span>
                <span className='stat-value'> {frequency} </span>
            </div>

        </div>
    )
}

export default StudyStats