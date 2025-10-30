# 38_5-4 two ways to navigate dynamic route

## There are two way to navigate one page to another : 1. <Link> component 2. useNavigate
## useNavigate() hook is used to navigate one page to another page without page reload. 
## It's return a function. The url path is the first param of the function.
## We need to import this hook form 'react-router'

### Example: 
### const Friend = props => {
###     const navigate = useNavigate();
###     const handleClick = id => {
###         navigate(`/friend/${id}`);
###     }
###     return (
###         <div>
###         </div>
###      )
### }
