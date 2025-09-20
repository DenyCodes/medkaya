import { FunctionComponent } from 'react'
import styles from './Bottom.module.css'

type BottomProps = {
  label: string
}

const Bottom: FunctionComponent<BottomProps> = ({ label }) => {
  return <b className={styles.BottomDiv}>{label}</b>
}

export default Bottom
