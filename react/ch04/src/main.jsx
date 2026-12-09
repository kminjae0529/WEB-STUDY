import { createRoot } from 'react-dom/client'
import App, { App2, App3 } from './App'   //from은 파일명임 


//컴포넌트 : jsx를 리턴하는 함수를 생성 

createRoot(document.getElementById('root')).render(<div>
<App />
<App2 />
<App3 />

</div>)
