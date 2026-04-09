\# START.MD – AI AGENT FRAMEWORK (LITE VERSION)



\## Mục tiêu



Framework này dùng để:

\- Khởi tạo project nhanh với AI Agent

\- Giữ context cơ bản của dự án

\- Làm việc ổn định trong các project nhỏ và vừa

\- Tránh mất context khi mở conversation mới



\---



\## I. Cấu trúc thư mục



/

├─ Start.md

│

├─ docs/

│  ├─ memory.md

│  ├─ progress.md

│  ├─ rule.md

│  ├─ architecture.md

│

├─ prompt/

│  ├─ master\_prompt.md

│  ├─ build\_prompt.md

│  ├─ handover\_prompt.md

│

└─ work/

&#x20;  └─ active\_task.md



\---



\## II. Mô tả file



\### docs/memory.md

\- Vision dự án

\- Core feature

\- Các quyết định quan trọng

\- Constraint cần nhớ lâu dài



\---



\### docs/progress.md

\- Phase hiện tại

\- Đã làm gì

\- Đang làm gì

\- Việc tiếp theo



\---



\### docs/rule.md

\- Quy tắc coding

\- Quy tắc không phá code cũ

\- Quy tắc đặt tên

\- Các rule đặc biệt của project



\---



\### docs/architecture.md

\- Tổng quan hệ thống

\- Các module chính

\- Flow cơ bản của app



\---



\### prompt/master\_prompt.md

\- Vision sản phẩm

\- Đối tượng người dùng

\- Core feature

\- Business logic chính



\---



\### prompt/build\_prompt.md

\- Hướng dẫn build project

\- Cấu trúc module

\- Quy ước code

\- API / data structure cơ bản



\---



\### prompt/handover\_prompt.md

\- Tóm tắt project hiện tại

\- Task đang làm

\- Những thay đổi gần nhất

\- Việc cần làm tiếp



\---



\### work/active\_task.md

\- Task hiện tại

\- Scope

\- File liên quan

\- Next step



\---



\## III. Flow làm việc



1\. Xác định yêu cầu

2\. Cập nhật master\_prompt nếu cần

3\. Tạo hoặc cập nhật active\_task

4\. Dùng AI build từng phần nhỏ

5\. Test và sửa lỗi

6\. Cập nhật progress

7\. Chuẩn bị handover cho phiên sau



\---



\## IV. Command System



\### .\\start

\- Khởi tạo project từ đầu

\- Tạo đầy đủ folder và file theo cấu trúc trên

\- Điền nội dung cơ bản cho từng file



\---



\### .\\handover

\- Tóm tắt trạng thái hiện tại

\- Cập nhật handover\_prompt.md

\- Chuẩn bị để tiếp tục ở conversation mới



\---



\### .\\UpdateProject

\- Cập nhật lại toàn bộ docs khi có thay đổi quan trọng

\- Đồng bộ:

&#x20; + memory.md

&#x20; + progress.md

&#x20; + architecture.md (nếu cần)

&#x20; + active\_task.md

&#x20; + handover\_prompt.md



\---



\## V. Nguyên tắc sử dụng



\- Không cần viết dài, chỉ cần đủ rõ

\- Luôn làm từng bước nhỏ

\- Không yêu cầu AI làm toàn bộ project trong 1 lần

\- Sau mỗi thay đổi quan trọng, cập nhật lại docs

\- Khi mở conversation mới, luôn dùng handover\_prompt



\---



\## VI. Mục tiêu cuối



\- Giữ project rõ ràng và không bị mất context

\- Làm việc nhanh với AI nhưng vẫn kiểm soát được

\- Có thể tiếp tục project bất cứ lúc nào mà không cần giải thích lại từ đầu

