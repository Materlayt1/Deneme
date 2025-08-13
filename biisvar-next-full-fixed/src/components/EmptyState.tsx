export default function EmptyState({ title = 'Kayıt bulunamadı', description = 'Sonuçları daraltmayı deneyin.' }) {
  return (
    <div className="py-16 text-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-600 mt-2">{description}</p>
    </div>
  )
}
