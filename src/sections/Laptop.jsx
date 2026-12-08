// CSS-built laptop frame. Children render inside the screen.
export default function Laptop({ children, className = '' }) {
  return (
    <div className={`laptop ${className}`}>
      <div className="laptop-lid">
        <span className="laptop-cam" aria-hidden="true" />
        <div className="laptop-screen">
          {children}
          <span className="laptop-glare" aria-hidden="true" />
        </div>
      </div>
      <div className="laptop-base" aria-hidden="true"><span /></div>
    </div>
  )
}
