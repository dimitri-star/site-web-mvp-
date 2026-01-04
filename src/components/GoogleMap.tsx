interface GoogleMapProps {
  address: string;
  className?: string;
}

export function GoogleMap({ address, className = "" }: GoogleMapProps) {
  // Encoder l'adresse pour l'URL Google Maps
  const encodedAddress = encodeURIComponent(address);
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dRWTGQxEwl0Fng&q=${encodedAddress}`;

  return (
    <div className={`w-full ${className}`}>
      <iframe
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={mapUrl}
        className="w-full h-full min-h-[400px] rounded-lg"
      />
    </div>
  );
}

