import react from 'react';
import {Wrapper,Container, ImageWrapper,Image,MainWrapper,MainImageWrapper, LogoImg, Content, Title} from './style'


  export  const Card = (props)=>{

    return (
      <Wrapper>
        <Container>
          <ImageWrapper>
            <Image src={props.data.image} />
          </ImageWrapper>
          <MainWrapper>
              <MainImageWrapper>
                <LogoImg src={props.data.image} />
              </MainImageWrapper>
              <Content>
                <Title>{props.data.name}</Title>
              </Content>
          </MainWrapper>
        </Container>
      </Wrapper>
    )
  
}

export default Card