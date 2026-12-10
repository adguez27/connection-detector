import useOnlineStatus from '../hooks/useOnlineStatus';

export default function ConnectionDetector() {
  const isOnline = useOnlineStatus();

  return <p role="status">{isOnline ? 'Con conexión' : 'Sin conexión'}</p>;
}
