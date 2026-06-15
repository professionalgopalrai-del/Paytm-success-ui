import { useEffect,useState } from "react";

function CountdownTimer() {
    const [time, setTime] = useState(14);

    useEffect(() => { 
        const interval = setInterval(() => {
            setTime((prev) =>{
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev -1;
        });
        },1000);

        return () => clearInterval(interval);
     }, []);

     return( 
        <div className="timer">
            00:{time.toString().padStart(2, "0")}
        </div>
     );
    }
    

    export default CountdownTimer;

