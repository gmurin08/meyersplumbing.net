
import styled from 'styled-components';

const NuCard = ({ children }) => {
  return (
    <StyledWrapper>
      <div className="card">
        {children}
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .card {
    width: 100%;
    height: 100%;
    padding: 1rem;
    border-radius: 1rem;
    background: #fff;
    box-shadow: 0 0 0 1px var(--color-gray-200), 0 10px 30px -12px rgba(11, 37, 55, 0.25);
    display: flex;
    justify-content: center;
    align-items: center;
    transition: box-shadow 0.2s ease, transform 0.2s ease;
  }
  .card:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 0 1px var(--color-brand), 0 16px 36px -12px rgba(11, 37, 55, 0.35);
  }
`;



export default NuCard;
