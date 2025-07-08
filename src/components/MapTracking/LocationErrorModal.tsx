const LocationErrorModal = ({ message }: { message: string }) => (
  <div className="bg-red-100 p-4 text-red-800 rounded">
    <p>{message}</p>
    <p>אנא אפשר גישה למיקום ונסה שוב.</p>
  </div>
);
export default LocationErrorModal;