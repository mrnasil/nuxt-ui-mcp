# Cline MCP Server Kurulum Rehberi

Bu dokuman, Nuxt UI MCP Server'ını Cline'da nasıl kullanacağınızı açıklamaktadır.

## 📋 Kurulum Adımları

### 1. MCP Server'ı Build Edin

```bash
npm run build
```

### 2. Nitro Server'ı Başlatın

```bash
npm run nitro:dev
```

Server http://localhost:3000 adresinde çalışacak.

### 3. Cline MCP Ayarlarını Yapılandırın

Cline'da Settings -> MCP Servers bölümüne gidin ve aşağıdaki konfigürasyonu ekleyin:

```json
{
  "mcpServers": {
    "nuxt-ui": {
      "transport": "http",
      "url": "http://localhost:3000/api/mcp"
    }
  }
}
```

### 3. Alternatif Konfigürasyon Yöntemi

Eğer yukarıdaki yöntem çalışmazsa, `cline_mcp_settings.json` dosyasını doğrudan Cline'ın konfigürasyon dizinine kopyalayabilirsiniz:

```bash
# Cline'ın konfigürasyon dizinini bulun
# Genellikle ~/.config/cline/ veya ~/.cline/ dizininde bulunur
cp cline_mcp_settings.json ~/.config/cline/mcp_settings.json
```

### 4. Server'ı Test Edin

MCP server'ının çalışıp çalışmadığını test etmek için:

```bash
# Server'ı başlat
node dist/index.js

# Başka bir terminalde test edin
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' | node dist/index.js
```

## 🛠️ Kullanılabilir Araçlar

### Bileşen Araçları

- **get_component_info**: Belirli bir Nuxt UI bileşeninin detaylarını getir
- **search_components**: Bileşenleri ara
- **get_components_by_category**: Kategoriye göre bileşenleri listele
- **validate_component_usage**: Bileşen kullanımını doğrula
- **get_component_examples**: Bileşen kullanım örneklerini getir
- **generate_component_code**: Vue bileşen kodu oluştur

### Konfigürasyon Araçları

- **get_ui_config**: UI konfigürasyonunu getir
- **update_ui_config**: UI konfigürasyonunu güncelle
- **get_themes**: Mevcut temaları listele
- **create_custom_theme**: Özel tema oluştur
- **generate_nuxt_config**: Nuxt konfigürasyonu oluştur
- **generate_tailwind_config**: Tailwind konfigürasyonu oluştur

## 📝 Cline'da Kullanım Örnekleri

### Örnek 1: UButton Bileşeni Hakkında Bilgi Almak

```
Cline'da şu komutu yazın:
"UButton bileşeni hakkında bilgi ver"

MCP server otomatik olarak get_component_info aracını kullanacak.
```

### Örnek 2: Form Bileşeni Oluşturmak

```
Cline'da şu komutu yazın:
"Nuxt UI kullanarak bir login formu oluştur"

MCP server otomatik olarak gerekli bileşenleri analiz edip kod oluşturacak.
```

### Örnek 3: Tema Konfigürasyonu

```
Cline'da şu komutu yazın:
"Koyu tema için Nuxt UI ayarlarını yap"

MCP server tema ayarlarını oluşturacak.
```

## 🔧 Sorun Giderme

### MCP Server Başlatılamıyor

1. Node.js versiyonunu kontrol edin (v18+)
2. Bağımlılıkların yüklendiğinden emin olun: `npm install`
3. Build işleminin tamamlandığından emin olun: `npm run build`

### Cline MCP Server'ı Görmüyor

1. Cline'ı yeniden başlatın
2. MCP konfigürasyonunun doğru dizinde olduğunu kontrol edin
3. JSON formatının geçerli olduğunu kontrol edin

### Permission Hataları

```bash
# Execution permission ekleyin
chmod +x dist/index.js
```

## 📚 Ek Kaynaklar

- [Nuxt UI Dokümantasyonu](https://ui.nuxt.com/)
- [MCP Protocol Dokümantasyonu](https://modelcontextprotocol.io/)
- [Cline Dokümantasyonu](https://docs.cline.bot/)

## 💡 İpuçları

1. **Performance**: Server'ı sürekli çalışır halde tutmak için background process olarak başlatın
2. **Development**: Geliştirme sırasında `npm run dev` kullanın
3. **Debugging**: Server loglarını görmek için `NODE_ENV=development` kullanın

## 🔄 Güncelleme

MCP server'ı güncellemek için:

```bash
git pull
npm install
npm run build
# Cline'ı yeniden başlatın
