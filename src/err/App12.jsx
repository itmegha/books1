import { ErrorBoundary } from "react-error-boundary";
import Mycom from "./Mycom";

function App12(){
    return
    (
        <>
         <ErrorBoundary  FallbackComponent={ErrorFallback}>
            <Mycom />
         </ErrorBoundary>
        </>
    )
}

export default App12;