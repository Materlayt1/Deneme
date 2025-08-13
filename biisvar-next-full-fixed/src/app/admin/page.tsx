import Container from '@/components/Container'

export default function AdminPage() {
  // Placeholder: rol bazlı korumalı admin panel
  return (
    <Container>
      <h1 className="text-xl font-semibold my-6">Admin Panel</h1>
      <ul className="list-disc ml-5 text-sm text-gray-700">
        <li>İlan onay/red</li>
        <li>Raporlama ve şikâyet yönetimi</li>
        <li>Kullanıcı yönetimi</li>
      </ul>
    </Container>
  )
}
