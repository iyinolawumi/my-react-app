/*import Child from './Child.jsx'
function Parent ({user}) {
return <Child user = {user} />
};*/

import Child from "./Child"
function Parent ({children}) {
    return (
        <div>{children}</div>
    )
}
export default Parent