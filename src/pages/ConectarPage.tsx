import { CONTENT } from '../constants/content';

const ConectarPage = () => {
  return (
    <div className="conectar-container">
      <iframe
        src={CONTENT.calendarUrl}
        style={{ border: 0 }}
        width="100%"
        height="100%"
        frameBorder="0"
        title="Conectar"
      ></iframe>

      <style>{`
        .conectar-container {
          width: 100vw;
          height: 100vh;
          overflow: hidden;
          background-color: #ffffff;
        }
      `}</style>
    </div>
  );
};

export default ConectarPage;
