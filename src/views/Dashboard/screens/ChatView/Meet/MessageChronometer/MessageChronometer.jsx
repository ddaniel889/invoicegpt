
import styles from './MessageChronometer.module.css'

const MessageChronometer = ({ message }) => {
    return (
        <div className={styles.messageTimer}>
            <p>{message.text}</p>

            Temporizador

            Horas
            00
            h

            Minutos
            00
            min

            Segundos
            00
            seg


            icon refresh
            Reiniciar

            icon play
            Comenzar

            Etiquetas rápidas

            Trabajo
            Descanso
            Ejercicio
            Cocinar

            Temporizadores recientes

            5:00
            Cafe
            icon play

            Pomodoro

            Descanso


            icono parar

            Parar


icono guardar
            Guardar variable
        </div>
    )
}

export default MessageChronometer