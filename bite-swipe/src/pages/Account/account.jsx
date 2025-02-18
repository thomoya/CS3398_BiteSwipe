import styles from './account.module.css';

export default function Account() {
  return (
    <>
        <ProfilePic />
        <Background /> 
    </>
  );
}

function Background() {
    return(
        <div className={styles.body}>
     </div>
     );
 }

 function ProfilePic() {
    return(
        <div className={styles.circle}>
        </div>
    );
 }
