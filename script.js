// Sử dụng key mới "articles_db_v2" để xóa bộ nhớ cũ và hiển thị đủ 6 bài viết mẫu
let articlesData = JSON.parse(localStorage.getItem("articles_db_v2")) || [
    {
        id: 1,
        title: "Màn hình 120Hz trở thành tiêu chuẩn mới trên smartphone tầm trung",
        category: "Công Nghệ",
        date: "27/11/2026",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
        summary: "Tần số quét 120Hz từng chỉ xuất hiện trên điện thoại cao cấp, nay đã phổ biến giúp trải nghiệm mượt mà hơn.",
        content: "<p>Trong những năm gần đây, công nghệ hiển thị trên điện thoại thông minh đã có bước tiến vượt bậc. Tần số quét 120Hz giờ đây đã được trang bị rộng rãi xuống phân khúc tầm trung và giá rẻ, mang lại trải nghiệm vuốt chạm cực mượt cho học sinh sinh viên.</p>"
    },
    {
        id: 2,
        title: "Giải đấu Esport Sinh Viên Toàn Quốc chính thức khởi tranh",
        category: "Esport & Game",
        date: "26/11/2026",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
        summary: "Hàng trăm đội tuyển đại học đăng ký tranh tài ở các bộ môn FPS và MOBA.",
        content: "<p>Không khí thể thao điện tử học đường đang nóng hơn bao giờ hết khi giải đấu Esport Sinh Viên Toàn Quốc chính thức mở cổng đăng ký, tạo sân chơi lành mạnh và chuyên nghiệp cho giới trẻ.</p>"
    },
    {
        id: 3,
        title: "Lộ trình tự học Lập trình Web cơ bản cho sinh viên năm nhất",
        category: "Công Nghệ",
        date: "25/11/2026",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
        summary: "Nắm vững bộ ba HTML5, CSS3 và JavaScript thuần là chìa khóa vàng giúp bạn tự tin hoàn thành mọi đồ án.",
        content: "<p>Nhiều bạn sinh viên mới bắt đầu học công nghệ thường choáng ngợp. Lời khuyên là hãy nắm thật chắc HTML5, CSS3 Grid/Flexbox và JavaScript thuần trước khi học các framework phức tạp.</p>"
    },
    {
        id: 4,
        title: "Cách Gen Z quản lý chi tiêu thông minh với các ứng dụng tài chính số",
        category: "Đời Sống",
        date: "24/11/2026",
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
        summary: "Thay vì ghi chép sổ tay, giới trẻ hiện nay tận dụng ví điện tử và ngân hàng số để kiểm soát dòng tiền.",
        content: "<p>Quản lý tài chính cá nhân luôn là bài toán quan trọng đối với sinh viên. Việc sử dụng ví điện tử và các ứng dụng quản lý chi tiêu giúp bạn cân đối thu chi hiệu quả, tránh tình trạng hết tiền trước kỳ hạn.</p>"
    },
    {
        id: 5,
        title: "Xu hướng thiết kế UI/UX tối giản được giới lập trình ưa chuộng năm 2026",
        category: "Công Nghệ",
        date: "23/11/2026",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
        summary: "Giao diện phẳng kết hợp chế độ tối (Dark Mode) đang là xu hướng chủ đạo trong các sản phẩm công nghệ.",
        content: "<p>Thiết kế tối giản giúp người dùng tập trung hoàn toàn vào nội dung chính, giảm thiểu sự xao nhãng và tăng tốc độ tải trang đáng kể cho các ứng dụng web.</p>"
    },
    {
        id: 6,
        title: "Bí quyết cân bằng giữa việc học trên lớp và làm thêm ngoài giờ",
        category: "Đời Sống",
        date: "22/11/2026",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
        summary: "Làm sao để vừa tích lũy được kinh nghiệm thực tế vừa đảm bảo điểm số các môn chuyên ngành trên trường?",
        content: "<p>Quản lý thời gian bằng thời khóa biểu số hóa và biết từ chối đúng lúc là những kỹ năng sống còn giúp sinh viên không bị quá tải giữa công việc và học tập.</p>"
    }
];

const newsListView = document.getElementById("news-list-view");
const articleDetailView = document.getElementById("article-detail-view");
const homeView = document.getElementById("home-view");
const adminView = document.getElementById("admin-view");
const heroBannerSection = document.getElementById("hero-banner-section");
const highlightsSection = document.getElementById("highlights-section");
const sidebarSection = document.getElementById("sidebar-section");

// Hiển thị danh sách trang chủ
function renderNewsList(data) {
    newsListView.innerHTML = "";
    if (data.length === 0) {
        newsListView.innerHTML = "<p>Không tìm thấy bài viết nào phù hợp.</p>";
        return;
    }
    data.forEach(article => {
        const card = document.createElement("div");
        card.className = "news-card";
        card.onclick = () => openArticleDetail(article.id);
        card.innerHTML = `
            <div class="card-img-wrap"><img src="${article.image}" alt="${article.title}"></div>
            <div class="card-body">
                <span class="badge">${article.category}</span>
                <h3>${article.title}</h3>
                <p>${article.summary}</p>
                <div class="card-footer"><span>📅 ${article.date}</span><span style="color: #0284c7; font-weight: bold;">Xem &rarr;</span></div>
            </div>`;
        newsListView.appendChild(card);
    });
}

// Chuyển đổi giữa các tab
function switchTab(tab, element) {
    if (element) {
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        element.classList.add("active");
    }

    articleDetailView.style.display = "none";
    homeView.style.display = "none";
    adminView.style.display = "none";
    heroBannerSection.style.display = "none";
    highlightsSection.style.display = "none";
    sidebarSection.style.display = "block";

    if (tab === 'home') {
        homeView.style.display = "block";
        heroBannerSection.style.display = "block";
        highlightsSection.style.display = "block";
        renderNewsList(articlesData);
    } else if (tab === 'admin') {
        adminView.style.display = "block";
        sidebarSection.style.display = "none";
        renderAdminTable();
    }
}

// Xem chi tiết bài viết
function openArticleDetail(articleId) {
    const article = articlesData.find(item => item.id === articleId);
    if (!article) return;

    document.getElementById("detail-category").innerText = article.category;
    document.getElementById("detail-title").innerText = article.title;
    document.getElementById("detail-date").innerText = article.date;
    document.getElementById("detail-image").src = article.image;
    document.getElementById("detail-body").innerHTML = article.content;
    document.getElementById("comment-list").innerHTML = "";

    homeView.style.display = "none";
    heroBannerSection.style.display = "none";
    highlightsSection.style.display = "none";
    articleDetailView.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Lọc chuyên mục
function filterCategory(category, element) {
    switchTab('home', element);
    const filtered = articlesData.filter(item => item.category === category);
    renderNewsList(filtered);
}

// Tìm kiếm nhanh bài viết
function searchNews() {
    const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
    const filtered = articlesData.filter(item => item.title.toLowerCase().includes(keyword));
    renderNewsList(filtered);
}

// --- QUẢN TRỊ ADMIN (THÊM - SỬA - XÓA) ---
function renderAdminTable() {
    const tbody = document.getElementById("admin-table-body");
    tbody.innerHTML = "";
    articlesData.forEach(article => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${article.id}</td>
            <td><strong>${article.title}</strong></td>
            <td>${article.category}</td>
            <td>
                <button class="btn-edit" onclick="editArticle(${article.id})">Sửa</button>
                <button class="btn-delete" onclick="deleteArticle(${article.id})">Xóa</button>
            </td>`;
        tbody.appendChild(tr);
    });
}

function saveArticle(event) {
    event.preventDefault();
    const id = document.getElementById("edit-id").value;
    const title = document.getElementById("admin-title").value;
    const category = document.getElementById("admin-category").value;
    const image = document.getElementById("admin-image").value;
    const summary = document.getElementById("admin-summary").value;
    const content = document.getElementById("admin-content").value;

    if (id) {
        const index = articlesData.findIndex(item => item.id == id);
        if (index !== -1) {
            articlesData[index] = { ...articlesData[index], title, category, image, summary, content };
        }
    } else {
        const newArticle = {
            id: Date.now(),
            title,
            category,
            image,
            summary,
            content: `<p>${content}</p>`,
            date: new Date().toLocaleDateString('vi-VN')
        };
        articlesData.push(newArticle);
    }

    localStorage.setItem("articles_db_v2", JSON.stringify(articlesData));
    resetAdminForm();
    renderAdminTable();
    alert("Đã lưu dữ liệu bài viết thành công!");
}

function editArticle(id) {
    const article = articlesData.find(item => item.id == id);
    if (!article) return;

    document.getElementById("edit-id").value = article.id;
    document.getElementById("admin-title").value = article.title;
    document.getElementById("admin-category").value = article.category;
    document.getElementById("admin-image").value = article.image;
    document.getElementById("admin-summary").value = article.summary;
    document.getElementById("admin-content").value = article.summary;
    document.getElementById("form-title").innerText = "✏️ Sửa Bài Viết";
    document.getElementById("btn-save-action").innerText = "Cập Nhật";
}

function deleteArticle(id) {
    if (confirm("Bạn có chắc chắn muốn xóa bài viết này không?")) {
        articlesData = articlesData.filter(item => item.id != id);
        localStorage.setItem("articles_db_v2", JSON.stringify(articlesData));
        renderAdminTable();
    }
}

function resetAdminForm() {
    document.getElementById("news-form").reset();
    document.getElementById("edit-id").value = "";
    document.getElementById("form-title").innerText = "➕ Thêm Bài Viết Mới";
    document.getElementById("btn-save-action").innerText = "Lưu Bài Viết";
}

function addComment(event) {
    event.preventDefault();
    const name = document.getElementById("comment-name").value;
    const text = document.getElementById("comment-text").value;
    const list = document.getElementById("comment-list");
    const li = document.createElement("li");
    li.innerHTML = `<strong>${name}:</strong> <p>${text}</p>`;
    list.appendChild(li);
    document.getElementById("comment-form").reset();
}

renderNewsList(articlesData);