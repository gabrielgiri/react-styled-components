import { useState } from "react";
import styled from "styled-components";
import { FaRocket } from "react-icons/fa";
import { MyBox, MyBox2, MyBox3 } from "./styled";

const Page = styled.div`
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const Row = styled.div`
  display: flex;
  gap: 24px;
  justify-content: center;
  flex-wrap: nowrap;

  @media (max-width: 768px) {
    flex-wrap: wrap;
  }
`;

const labels = [
  "Styled Components",
  "Vite + React",
  "TypeScript",
  "Flex Layout",
  "UI Moderna",
];

function App() {
  const [entrarList, setEntrarList] = useState(labels.map(() => true));

  const toggleEntrar = (index: number) => {
    setEntrarList((prev) =>
      prev.map((value, i) => (i === index ? !value : value))
    );
  };

  return (
    <Page>
      <Row>
        {labels.map((text, i) => (
          <MyBox $entrar={entrarList[i]} onClick={() => toggleEntrar(i)}>
            {text}
          </MyBox>
        ))}
      </Row>

      <Row>
        {labels.map((text, i) => (
          <MyBox2 key={`b2-${i}`}>
            <FaRocket />
            {text}
          </MyBox2>
        ))}
      </Row>

      <Row>
        {labels.map((text, i) => (
          <MyBox3 key={`b3-${i}`}>{text}</MyBox3>
        ))}
      </Row>
    </Page>
  );
}

export default App;
