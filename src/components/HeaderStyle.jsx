import styled from 'styled-components'

export const Header_holder = styled.div `
    width: 100%;
    height: 13vh;
    background-color: white;
    box-shadow: rgba(0, 0, 0, 0.13) 0px 3px 6px, rgba(0, 0, 0, 0.20) 0px 3px 6px;;
    display: flex;
    margin: 0px;
    position: fixed;
    justify-content: center;
    /* margin-bottom: 60px; */

 `;
export const Header_holder_wrapper = styled.div `
    width: 85%;
    height: 100%;
    background-color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .contact{
        display: flex;
        align-items: center;
        justify-content: center;
        width: 30%;
        height: 10vh;  
    }
    
    .holder{
      width: 40%;
      h1{
            color: darkgray;
            font-size: 40px;
            
            span{
                color: tomato;
            }
        }
    }
     ul{
      width: 60%;
       display: flex;
      justify-content: space-between;
       align-items: center;
      font-Family:  Poppins, sans-serif;
      li{
        font-Size:  19px;
        font-Style: normal;
        font-weight: 500;
       list-style: none;
       color: blue;
       cursor: pointer;
       padding: 20px 20px;
       margin-bottom: 10px;
     
        border-bottom: 2px solid transparent;
       
        
      }
      li:hover{
          border-bottom: 2px solid;
          
        }
     
     }
     @media screen and (max-width: 480px) {
      .header_logo_holder{
        width: 100%;
        display: flex;
        justify-content: center;
         h1{
         
            font-size: 60px;
       
        }
      }
        ul{
          display: none;
        }
     }
     @media screen and (min-width:600px) and (max-width:900px) {
       .header_logo_holder{
        width: 100%;
        display: flex;
         justify-content: center;
        h1{
          font-size: 70px;
        }
       }
       ul {
        display: none;
       
        
       }
     }
 `