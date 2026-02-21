import { useEffect, useState } from "react"

export default function WilayahFilter() {
  const [provinces, setProvinces] = useState<any[]>([])
  const [regencies, setRegencies] = useState<any[]>([])
  const [districts, setDistricts] = useState<any[]>([])

  const [selectedProvince, setSelectedProvince] = useState<number | null>(null)
  const [selectedRegency, setSelectedRegency] = useState<number | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      const prov = await fetch("/data/provinces.json")
      const reg = await fetch("/data/regencies.json")
      const dist = await fetch("/data/districts.json")

      const provData = await prov.json()
      const regData = await reg.json()
      const distData = await dist.json()

      setProvinces(provData)
      setRegencies(regData)
      setDistricts(distData)
    }

    fetchData()
  }, [])

  const filteredRegencies = regencies.filter(
    (r) => Number(r.province_id) === Number(selectedProvince)
  )

  const filteredDistricts = districts.filter(
    (d) => Number(d.regency_id) === Number(selectedRegency)
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl">

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Filter Wilayah Indonesia
        </h2>

        {/* PROVINSI */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Pilih Provinsi
          </label>
          <select
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
            value={selectedProvince ?? ""}
            onChange={(e) => {
              setSelectedProvince(Number(e.target.value))
              setSelectedRegency(null)
              setSelectedDistrict(null)
            }}
          >
            <option value="">-- Pilih Provinsi --</option>
            {provinces.map((prov) => (
              <option key={prov.id} value={prov.id}>
                {prov.name}
              </option>
            ))}
          </select>
        </div>

        {/* KABUPATEN */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Pilih Kabupaten
          </label>
          <select
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition disabled:bg-gray-200"
            value={selectedRegency ?? ""}
            disabled={!selectedProvince}
            onChange={(e) => {
              setSelectedRegency(Number(e.target.value))
              setSelectedDistrict(null)
            }}
          >
            <option value="">-- Pilih Kabupaten --</option>
            {filteredRegencies.map((reg) => (
              <option key={reg.id} value={reg.id}>
                {reg.name}
              </option>
            ))}
          </select>
        </div>

        {/* DISTRIK */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Pilih Distrik
          </label>
          <select
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition disabled:bg-gray-200"
            value={selectedDistrict ?? ""}
            disabled={!selectedRegency}
            onChange={(e) => {
              setSelectedDistrict(Number(e.target.value))
            }}
          >
            <option value="">-- Pilih Distrik --</option>
            {filteredDistricts.map((dist) => (
              <option key={dist.id} value={dist.id}>
                {dist.name}
              </option>
            ))}
          </select>
        </div>

        {/* HASIL PILIHAN */}
        {selectedDistrict && (
          <div className="bg-blue-50 p-4 rounded-xl text-sm text-gray-700 border border-blue-200">
            <p><strong>Provinsi:</strong> {provinces.find(p => p.id === selectedProvince)?.name}</p>
            <p><strong>Kabupaten:</strong> {regencies.find(r => r.id === selectedRegency)?.name}</p>
            <p><strong>Distrik:</strong> {districts.find(d => d.id === selectedDistrict)?.name}</p>
          </div>
        )}

      </div>
    </div>
  )
}