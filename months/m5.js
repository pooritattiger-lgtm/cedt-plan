/* เดือน 5 */
MD[5] = {
math:{
 title:"เดือน 5 คณิต: ตรีโกณมิติ 2 และเรขาคณิตวิเคราะห์",
 intro:"ต่อจากเดือน 4 ด้วยสูตรมุมประกอบและกฎ sin/cos ที่ใช้แก้สามเหลี่ยมทุกรูป จากนั้นเรียนเรขาคณิตวิเคราะห์ ซึ่งเป็นพื้นฐานของภาคตัดกรวยในเดือน 7",
 lessons:[
 ["5.1","เอกลักษณ์และสูตรมุม",`<div class="formula"><div>sin²A + cos²A = 1      1 + tan²A = sec²A</div><div>sin(A ± B) = sin A cos B ± cos A sin B</div><div>cos(A ± B) = cos A cos B ∓ sin A sin B</div><div>sin 2A = 2 sin A cos A</div><div>cos 2A = cos²A − sin²A = 1 − 2sin²A = 2cos²A − 1</div><div>tan(A + B) = (tan A + tan B) / (1 − tan A tan B)</div></div>
 <ul><li>หาค่ามุมแปลกๆ ด้วยการแยกเป็นมุมที่รู้จัก เช่น 75° = 45° + 30° · 15° = 45° − 30°</li>
 <li>พิสูจน์เอกลักษณ์: เริ่มจากฝั่งที่ยาวกว่า เปลี่ยนทุกอย่างเป็น sin กับ cos แล้วจัดรูป</li></ul>
 <p class="tip"><b>จำเครื่องหมาย:</b> sin รักษาเครื่องหมายเดิม (±) ส่วน cos กลับเครื่องหมาย (∓)</p>`],
 ["5.2","กฎของไซน์และกฎของโคไซน์",`<div class="formula"><div>กฎของไซน์: a/sin A = b/sin B = c/sin C</div><div>กฎของโคไซน์: c² = a² + b² − 2ab cos C</div><div>พื้นที่สามเหลี่ยม = ½ ab sin C</div></div>
 <ul><li>รู้ 2 มุม 1 ด้าน หรือ 2 ด้านกับมุมตรงข้าม → ใช้กฎของไซน์</li>
 <li>รู้ 3 ด้าน หรือ 2 ด้านกับมุมระหว่างด้าน → ใช้กฎของโคไซน์</li>
 <li>ด้าน a อยู่ตรงข้ามมุม A เสมอ</li></ul>
 <p class="tip"><b>เช็กคำตอบ:</b> ด้านที่ยาวที่สุดต้องอยู่ตรงข้ามมุมที่ใหญ่ที่สุด</p>`],
 ["5.3","เรขาคณิตวิเคราะห์",`<div class="formula"><div>ระยะทาง = √((x₂ − x₁)² + (y₂ − y₁)²)</div><div>จุดกึ่งกลาง = ((x₁ + x₂)/2, (y₁ + y₂)/2)</div><div>ความชัน m = (y₂ − y₁)/(x₂ − x₁)</div><div>สมการเส้นตรง: y − y₁ = m(x − x₁)  หรือ  y = mx + c</div><div>Ax + By + C = 0 มีความชัน −A/B</div><div>ระยะจากจุด (x₀, y₀) ถึงเส้นตรง = |Ax₀ + By₀ + C| / √(A² + B²)</div></div>
 <ul><li>เส้นขนาน: ความชันเท่ากัน · เส้นตั้งฉาก: m₁ × m₂ = −1</li>
 <li>เส้นแนวนอน y = k มีความชัน 0 · เส้นแนวตั้ง x = k ไม่มีความชัน</li></ul>
 <p class="tip"><b>เทคนิค:</b> วาดจุดลงกระดาษคร่าวๆ ก่อนทุกครั้ง ช่วยเช็กว่าความชันบวกหรือลบ และคำตอบสมเหตุสมผลไหม</p>`]
 ],
 pass:10,
 ex:[
 ["จงหาค่า sin 75°","sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4"],
 ["จงหาค่า cos 15°","cos(45° − 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4"],
 ["sin θ = 3/5 และ θ เป็นมุมแหลม จงหา sin 2θ","cos θ = 4/5 · sin 2θ = 2 × 3/5 × 4/5 = 24/25"],
 ["จากข้อ 3 จงหา cos 2θ","1 − 2sin²θ = 1 − 18/25 = 7/25"],
 ["จัดรูป (1 − cos²x)/sin x","sin²x / sin x = sin x"],
 ["สามเหลี่ยม ABC มี A = 30°, B = 45° และ a = 10 จงหา b","b = a sin B / sin A = 10 × (√2/2) ÷ (1/2) = 10√2"],
 ["สามเหลี่ยมมี a = 3, b = 5 และ C = 60° จงหา c","c² = 9 + 25 − 2(3)(5)(1/2) = 19 ได้ c = √19"],
 ["สามเหลี่ยมมีด้าน 6 และ 8 มุมระหว่างสองด้านนี้ 30° พื้นที่เท่าไร","½ × 6 × 8 × sin 30° = 12 ตารางหน่วย"],
 ["จงหาระยะทางระหว่างจุด (1, 2) และ (4, 6)","√(3² + 4²) = 5"],
 ["จงหาจุดกึ่งกลางของ (−2, 3) และ (4, 7)","((−2 + 4)/2, (3 + 7)/2) = (1, 5)"],
 ["จงหาสมการเส้นตรงที่ผ่าน (1, 2) และมีความชัน 3","y − 2 = 3(x − 1) ได้ y = 3x − 1"],
 ["จงหาสมการเส้นตรงที่ผ่าน (0, 3) และตั้งฉากกับ y = 2x + 1","ความชัน −1/2 ได้ y = −x/2 + 3"],
 ["จงหาระยะจากจุด (1, 1) ถึงเส้นตรง 3x + 4y − 2 = 0","|3 + 4 − 2| / √(9 + 16) = 5/5 = 1"]
 ]
},
python:{
 title:"เดือน 5 Python: dict set tuple และอ่าน-เขียนไฟล์",
 intro:"โครงสร้างข้อมูลอีก 3 แบบที่ทำให้โจทย์นับ ค้นหา และจับคู่ง่ายขึ้นมาก แล้วปิดท้ายด้วยการบันทึกข้อมูลลงไฟล์ ทำให้โปรแกรมจำข้อมูลได้แม้ปิดไปแล้ว",
 lessons:[
 ["5.1","tuple และ set",code(`# tuple: เหมือน list แต่แก้ไขไม่ได้
point = (3, 4)
x, y = point            # แตกค่า (unpacking)
a, b = 1, 2
a, b = b, a             # สลับค่าในบรรทัดเดียว

# set: ไม่มีตัวซ้ำ ไม่มีลำดับ ค้นหาเร็ว
A = {1, 2, 3, 4}
B = {3, 4, 5}
print(A | B)    # {1, 2, 3, 4, 5}  ยูเนียน
print(A & B)    # {3, 4}           อินเตอร์เซกชัน
print(A - B)    # {1, 2}           ผลต่าง
A.add(9)
print(len(set("banana")))   # 3 ตัวอักษรไม่ซ้ำ`)+
 `<p class="tip"><b>เชื่อมกับคณิต:</b> set ใน Python ทำงานเหมือนบทเซตเดือน 1 ทุกอย่าง ลองใช้ตรวจคำตอบแบบฝึกเซตได้</p>`],
 ["5.2","dict (พจนานุกรม)",code(`score = {"ต้น": 85, "ฝน": 92}
score["บีม"] = 78             # เพิ่ม/แก้ค่า
print(score["ฝน"])             # 92
print(score.get("โอ", 0))      # 0 ไม่มี key ก็ไม่ error

for name, s in score.items():
    print(name, s)

# รูปแบบนับความถี่ (ใช้บ่อยมาก)
count = {}
for w in "a b a c b a".split():
    count[w] = count.get(w, 0) + 1
print(count)                   # {'a': 3, 'b': 2, 'c': 1}

best = max(score, key=score.get)   # key ที่ค่ามากสุด`)+
 `<p class="tip"><b>จำ:</b> key ต้องไม่ซ้ำและแก้ไขไม่ได้ (ใช้ str, int, tuple ได้ แต่ list ไม่ได้)</p>`],
 ["5.3","อ่านและเขียนไฟล์",code(`# เขียน ("w" เขียนทับ, "a" ต่อท้าย)
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("บรรทัดแรก\\n")
    f.write("บรรทัดสอง\\n")

# อ่านทีละบรรทัด
with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print(line.strip())

# อ่านไฟล์ CSV แบบง่าย: ชื่อ,คะแนน
with open("scores.csv", encoding="utf-8") as f:
    rows = [line.strip().split(",") for line in f if line.strip()]`)+
 `<p class="tip"><b>ทำไมใช้ with:</b> ไฟล์จะถูกปิดให้อัตโนมัติแม้โปรแกรม error กลางทาง และใส่ encoding="utf-8" เสมอเมื่อมีภาษาไทย ถ้าเขียนโค้ดบนเว็บรันออนไลน์ ไฟล์อาจหายเมื่อปิดหน้า ให้ลองบน Thonny หรือ VS Code</p>`]
 ],
 pass:6,
 ex:[
 ["รับประโยค แล้วนับว่าแต่ละคำปรากฏกี่ครั้ง",code(`count = {}
for w in input().split():
    count[w] = count.get(w, 0) + 1
for w, c in count.items():
    print(w, c)`)],
 ["รับ n แล้วรับ “ชื่อ คะแนน” n บรรทัด เก็บใน dict แล้วแสดงชื่อคนที่ได้คะแนนสูงสุด",code(`n = int(input())
score = {}
for _ in range(n):
    name, s = input().split()
    score[name] = int(s)
print(max(score, key=score.get))`)],
 ["รับเลขสองบรรทัด แสดงเลขที่อยู่ในทั้งสองชุด เรียงจากน้อยไปมาก",code(`a = set(map(int, input().split()))
b = set(map(int, input().split()))
print(sorted(a & b))`)],
 ["รับคำ 1 คำ บอกว่ามีตัวอักษรไม่ซ้ำกี่ตัว และมีตัวซ้ำหรือไม่",code(`w = input()
u = len(set(w))
print(u, "มีตัวซ้ำ" if u < len(w) else "ไม่มีตัวซ้ำ")`)],
 ["ทำสมุดโทรศัพท์ใน dict 3 รายชื่อ รับชื่อที่ต้องการค้น ถ้าไม่เจอให้แสดง “ไม่พบ”",code(`phone = {"ต้น": "081-111-1111", "ฝน": "082-222-2222", "บีม": "083-333-3333"}
print(phone.get(input("ชื่อ: "), "ไม่พบ"))`)],
 ["เขียนฟังก์ชัน stats(nums) คืน (min, max, ค่าเฉลี่ย) เป็น tuple แล้วแตกค่ามาแสดง",code(`def stats(nums):
    return min(nums), max(nums), sum(nums) / len(nums)

lo, hi, avg = stats([4, 8, 15, 16, 23, 42])
print(lo, hi, avg)`)],
 ["เขียนรายชื่อ 3 ชื่อลงไฟล์ names.txt บรรทัดละชื่อ แล้วเปิดอ่านกลับมานับจำนวนบรรทัด",code(`names = ["ต้น", "ฝน", "บีม"]
with open("names.txt", "w", encoding="utf-8") as f:
    for n in names:
        f.write(n + "\\n")

with open("names.txt", encoding="utf-8") as f:
    print(len(f.readlines()))`)],
 ["ไฟล์ scores.csv มีบรรทัดละ “ชื่อ,คะแนน” อ่านแล้วคำนวณคะแนนเฉลี่ย",code(`total, n = 0, 0
with open("scores.csv", encoding="utf-8") as f:
    for line in f:
        if line.strip():
            name, s = line.strip().split(",")
            total += float(s)
            n += 1
print(total / n if n else 0)`)]
 ],
 exNote:"เขียนต่างจากเฉลยได้ ถ้าลองหลายค่าแล้วผลถูกก็ใช้ได้",
 project:{t:"มินิโปรเจกต์: สมุดคำศัพท์ที่บันทึกลงไฟล์",
  d:"เก็บคำศัพท์ TGAT ใน dict {คำ: ความหมาย} บันทึกลงไฟล์ vocab.txt (บรรทัดละ คำ,ความหมาย) เมนู 1) เพิ่มคำ 2) ดูทั้งหมด 3) ทดสอบสุ่ม 5 คำ 4) บันทึกและออก เปิดโปรแกรมครั้งต่อไปต้องโหลดคำเดิมกลับมา ใช้ random.sample สุ่มคำ",
  a:code(`import random, os
FILE = "vocab.txt"

def load():
    d = {}
    if os.path.exists(FILE):
        with open(FILE, encoding="utf-8") as f:
            for line in f:
                if "," in line:
                    w, m = line.strip().split(",", 1)
                    d[w] = m
    return d

def save(d):
    with open(FILE, "w", encoding="utf-8") as f:
        for w, m in d.items():
            f.write(f"{w},{m}\\n")

vocab = load()
while True:
    c = input("1) เพิ่ม 2) ดู 3) ทดสอบ 4) บันทึกและออก: ")
    if c == "1":
        vocab[input("คำ: ")] = input("ความหมาย: ")
    elif c == "2":
        for w, m in sorted(vocab.items()):
            print(w, "-", m)
    elif c == "3":
        score = 0
        words = random.sample(list(vocab), min(5, len(vocab)))
        for w in words:
            ans = input(f"{w} แปลว่า: ")
            if ans.strip() == vocab[w]:
                score += 1
            else:
                print("เฉลย:", vocab[w])
        print(f"ได้ {score}/{len(words)}")
    elif c == "4":
        save(vocab)
        break`)}
},
tpat3:{
 title:"เดือน 5 TPAT3: ไฟฟ้ากระแสและวงจรไฟฟ้า",
 intro:"ไฟฟ้าเป็นพาร์ทที่ออกเยอะใน TPAT3 และใช้ในชีวิตจริง เช่น คิดค่าไฟ เดือนนี้ฝึกยุบวงจรอนุกรม-ขนานจนคล่อง และคำนวณกำลังไฟฟ้า",
 lessons:[
 ["5.1","กระแส ความต่างศักย์ และความต้านทาน",`<div class="formula"><div>กระแส I = Q/t   (แอมแปร์ A = คูลอมบ์ต่อวินาที)</div><div>กฎของโอห์ม V = IR</div><div>ความต้านทานของลวด R = ρL/A   (ยาวขึ้น R มากขึ้น · หนาขึ้น R น้อยลง)</div><div>กำลังไฟฟ้า P = VI = I²R = V²/R   (วัตต์ W)</div><div>พลังงานไฟฟ้า W = Pt · ค่าไฟ = จำนวนหน่วย (kWh) × ราคาต่อหน่วย</div></div>
 <p class="tip"><b>ค่าไฟ:</b> แปลงวัตต์เป็นกิโลวัตต์ (หาร 1000) แล้วคูณชั่วโมง ได้จำนวน “หน่วย” เช่น 1500 W เปิด 2 ชั่วโมง = 3 หน่วย</p>`],
 ["5.2","วงจรอนุกรม ขนาน และแบตเตอรี่",`<div class="scroll"><table><thead><tr><th></th><th>อนุกรม</th><th>ขนาน</th></tr></thead><tbody>
 <tr><td><b>ความต้านทานรวม</b></td><td>R = R₁ + R₂ + …</td><td>1/R = 1/R₁ + 1/R₂ + …</td></tr>
 <tr><td><b>กระแส</b></td><td>เท่ากันทุกตัว</td><td>แบ่งกัน รวมกันเท่ากระแสหลัก</td></tr>
 <tr><td><b>ความต่างศักย์</b></td><td>แบ่งกัน รวมกันเท่าแหล่งจ่าย</td><td>เท่ากันทุกตัว</td></tr></tbody></table></div>
 <ul style="margin-top:12px"><li>สองตัวขนาน: R = R₁R₂/(R₁ + R₂) · n ตัวเท่ากันขนาน: R/n</li>
 <li>แบตเตอรี่มีความต้านทานภายใน r: E = I(R + r) และความต่างศักย์ที่ขั้ว V = E − Ir</li>
 <li>แอมมิเตอร์ต่ออนุกรม · โวลต์มิเตอร์ต่อขนาน</li></ul>
 <p class="tip"><b>ยุบวงจร:</b> เริ่มจากกลุ่มที่อยู่ลึกที่สุด รวมทีละกลุ่มแล้ววาดวงจรใหม่ จนเหลือตัวต้านทานตัวเดียว แล้วค่อยย้อนกลับหากระแสแต่ละสาย</p>`]
 ],
 pass:7,
 ex:[
 ["ประจุ 2 C ไหลผ่านลวดใน 4 s กระแสเท่าไร","I = 2/4 = 0.5 A"],
 ["ตัวต้านทาน 10 Ω ต่อกับความต่างศักย์ 5 V กระแสเท่าไร","I = 5/10 = 0.5 A"],
 ["ตัวต้านทาน 2, 3 และ 5 Ω ต่ออนุกรมกับแบตเตอรี่ 20 V จงหากระแสและความต่างศักย์คร่อม 5 Ω","R = 10 Ω · I = 2 A · V = 2 × 5 = 10 V"],
 ["ตัวต้านทาน 6 Ω และ 3 Ω ต่อขนานกัน ความต้านทานรวมเท่าไร","(6 × 3)/(6 + 3) = 2 Ω"],
 ["ตัวต้านทาน 12 Ω สามตัวต่อขนานกัน ความต้านทานรวมเท่าไร","12/3 = 4 Ω"],
 ["ตัวต้านทาน 6 Ω ต่ออนุกรมกับกลุ่มของ 4 Ω สองตัวที่ต่อขนานกัน ความต้านทานรวมเท่าไร","4 ∥ 4 = 2 Ω · รวม 6 + 2 = 8 Ω"],
 ["หลอดไฟ 100 W 220 V มีกระแสและความต้านทานเท่าไร","I = 100/220 ≈ 0.45 A · R = V²/P = 220²/100 = 484 Ω"],
 ["แอร์ 1500 W เปิดวันละ 8 ชั่วโมง 30 วัน ค่าไฟหน่วยละ 4 บาท เสียค่าไฟเท่าไร","1.5 × 8 × 30 = 360 หน่วย × 4 = 1,440 บาท"],
 ["ดึงลวดให้ยาวขึ้นเป็น 2 เท่า โดยปริมาตรคงที่ ความต้านทานเปลี่ยนเป็นกี่เท่า","ยาว 2 เท่า พื้นที่หน้าตัดเหลือครึ่ง R = ρL/A จึงเป็น 2 × 2 = 4 เท่า"],
 ["แบตเตอรี่ E = 12 V ความต้านทานภายใน 1 Ω ต่อกับตัวต้านทาน 5 Ω จงหากระแสและความต่างศักย์ที่ขั้ว","I = 12/(5 + 1) = 2 A · V = 12 − 2 × 1 = 10 V"]
 ]
},
tgat:{
 title:"เดือน 5 TGAT: Reported speech อ่านบทความยาว และมิติสัมพันธ์",
 intro:"Reported speech ใช้ความรู้ tense ทั้งหมดที่เรียนมา บทความยาวต้องฝึกบริหารเวลา และ TGAT2 เดือนนี้เริ่มพาร์ทมิติสัมพันธ์ ซึ่งต่อยอดจากที่ฝึกใน TPAT3 เดือน 1",
 lessons:[
 ["5.1","Reported speech",`<div class="scroll"><table><thead><tr><th>คำพูดตรง</th><th>รายงาน (ถอย tense)</th></tr></thead><tbody>
 <tr><td>V1 (present simple)</td><td>V2</td></tr><tr><td>is/am/are + V-ing</td><td>was/were + V-ing</td></tr>
 <tr><td>V2 / has, have + V3</td><td>had + V3</td></tr><tr><td>will / can</td><td>would / could</td></tr></tbody></table></div>
 <ul style="margin-top:12px"><li>เปลี่ยนคำบอกเวลา: now → then · today → that day · tomorrow → the next day · yesterday → the day before · here → there · this → that</li>
 <li><b>คำถาม Yes/No:</b> asked + if/whether + ประธาน + กริยา · <i>He asked if I liked coffee.</i></li>
 <li><b>คำถาม Wh-:</b> asked + where/what + ประธาน + กริยา ไม่สลับที่ · <i>She asked where I lived.</i></li>
 <li><b>คำสั่ง:</b> told + คน + to V / not to V · <i>He told us not to talk.</i></li></ul>
 <p class="tip"><b>ไม่ต้องถอย tense:</b> เมื่อเป็นความจริงทั่วไป (<i>He said the sun rises in the east.</i>) หรือกริยารายงานเป็นปัจจุบัน (<i>She says she is busy.</i>)</p>`],
 ["5.2","อ่านบทความยาว",`<ol class="steps"><li>อ่านคำถามก่อน (ยังไม่ต้องอ่านตัวเลือก) จะได้รู้ว่าต้องหาอะไร</li>
 <li>อ่านประโยคแรกของทุกย่อหน้า แล้วจดสั้นๆ ข้างย่อหน้าว่าแต่ละย่อหน้าพูดเรื่องอะไร</li>
 <li>ข้อ detail ใช้คำสำคัญ scan ไปยังย่อหน้าที่เกี่ยวข้อง แล้วอ่านละเอียดเฉพาะตรงนั้น</li>
 <li>ข้อ main idea, purpose, tone ทำทีหลังสุด เพราะตอนนั้นเข้าใจทั้งเรื่องแล้ว</li></ol>
 <p class="tip"><b>เวลา:</b> ตั้งเป้าข้อละประมาณ 1–1.5 นาที ข้อไหนเกิน 2 นาทีให้เดาไว้ก่อนแล้วกลับมาทีหลัง คำบอก tone ที่เจอบ่อย: critical (วิจารณ์) · optimistic (มองแง่ดี) · neutral (เป็นกลาง) · concerned (กังวล)</p>`],
 ["5.3","มิติสัมพันธ์ (TGAT2)",`<ul><li><b>พับกล่อง:</b> ช่องที่ห่างกันหนึ่งช่องในแถวเดียวกันคือหน้าตรงข้าม หน้าตรงข้ามไม่มีทางเห็นพร้อมกันในภาพเดียว</li>
 <li><b>หมุนภาพ:</b> การหมุนบนระนาบไม่ทำให้ภาพกลับซ้าย-ขวา ตัวเลือกที่เป็นภาพสะท้อนกระจกตัดทิ้งได้ทันที</li>
 <li><b>ภาพต่าง:</b> เลือกจุดเด่นหนึ่งจุด (เช่น มุมที่มีจุดดำ) แล้วตามดูว่าอยู่ตำแหน่งสัมพันธ์เดียวกันทุกภาพไหม</li>
 <li><b>นับลูกบาศก์:</b> นับทีละชั้นจากบนลงล่าง อย่าลืมก้อนที่ซ่อนอยู่ข้างใต้ซึ่งต้องมีเพื่อรองรับก้อนข้างบน</li></ul>
 <p class="tip"><b>ฝึกเร็ว:</b> ข้อมิติสัมพันธ์ไม่ควรใช้เกิน 1 นาทีต่อข้อ ถ้ายังมองไม่ออกให้ข้ามไปก่อน</p>`]
 ],
 pass:9,
 ex:[
 ["She said, “I am tired.”  → She said that ___","she was tired."],
 ["He said, “I will call you tomorrow.”  → He said that ___","he would call me the next day."],
 ["“Where do you live?” she asked me.  → She asked me ___","where I lived. (ไม่สลับประธานกับกริยา)"],
 ["“Do you like coffee?” he asked.  → He asked ___","if (whether) I liked coffee."],
 ["The teacher said to us, “Don't talk.”  → The teacher told us ___","not to talk."],
 ["หาที่ผิด: <i>She asked me where did I go last night.</i>","where did I go → where I had gone (reported question ไม่ใช้รูปคำถาม)"],
 ["<i>Passage:</i> (1) Every year, people throw away millions of tonnes of old phones, laptops and other electronic devices. This “e-waste” contains valuable metals such as gold and copper, but it also contains harmful substances like lead and mercury. (2) In many countries, e-waste is sent to informal recycling sites, where workers burn cables to recover metal. The smoke damages their lungs and pollutes nearby soil and water. (3) Some companies now design products that are easier to repair and recycle. If consumers keep their devices longer and return them to official collection points, the amount of dangerous e-waste could fall significantly.<br><b>What is the main idea?</b>","ขยะอิเล็กทรอนิกส์มีทั้งของมีค่าและสารอันตราย และการออกแบบที่ดีกับพฤติกรรมผู้ใช้ช่วยลดปัญหาได้"],
 ["จากบทความข้อ 7 ย่อหน้าที่ 2 มีหน้าที่อะไร","บอกผลเสียของการรีไซเคิลแบบไม่เป็นทางการต่อคนงานและสิ่งแวดล้อม"],
 ["จากบทความข้อ 7 ผู้เขียนน่าจะเห็นด้วยกับข้อใด: (a) phones should be replaced every year (b) repairing devices helps reduce e-waste (c) all recycling is dangerous","(b) ย่อหน้า 3 สนับสนุนการซ่อมและใช้งานนานขึ้น"],
 ["ลูกบาศก์วางเป็นขั้นบันได 3 ขั้น ขั้นล่างยาว 3 ก้อน ขั้นกลาง 2 ก้อน ขั้นบน 1 ก้อน (ซ้อนกันชิดผนัง) และลึก 2 แถว ใช้ลูกบาศก์ทั้งหมดกี่ก้อน","หน้าตัดหนึ่งแถว 3 + 2 + 1 = 6 ก้อน × ลึก 2 แถว = 12 ก้อน"],
 ["รูปบนกระดาษที่หมุนไปกี่องศาก็ตาม จะกลายเป็นภาพสะท้อนกระจกของรูปเดิมได้หรือไม่","ไม่ได้ การหมุนในระนาบไม่เปลี่ยนซ้าย-ขวา ภาพสะท้อนต้องพลิกกระดาษเท่านั้น"],
 ["มองลูกเต๋ามาตรฐานจากมุมหนึ่ง เห็นพร้อมกัน 3 หน้า ผลรวมของแต้มที่เห็นมากที่สุดเป็นเท่าไร","15 (หน้า 4, 5, 6 อยู่ติดกันได้ เพราะคู่ตรงข้ามคือ 4–3, 5–2, 6–1)"]
 ]
}
};
MC[5] = [["math","อ่านบท 5.1–5.3 และจำสูตรมุมประกอบได้"],["math","ทำแบบฝึก 13 ข้อ ถูกอย่างน้อย 10 ข้อ"],
 ["python","เขียนแบบฝึก 8 ข้อให้รันได้จริง (ข้อไฟล์ลองบนเครื่อง)"],["python","มินิโปรเจกต์สมุดคำศัพท์เสร็จ และใส่คำศัพท์ชุด 1–2 ลงไป"],
 ["tpat3","ทำแบบฝึก 10 ข้อ ถูกอย่างน้อย 7 ข้อ"],
 ["tgat","อ่านบทความภาษาอังกฤษยาวสัปดาห์ละ 2 เรื่อง"],["tgat","ทำแบบฝึก 12 ข้อ ถูกอย่างน้อย 9 ข้อ"]];
Object.assign(MV, {
 "math5-0":[["ฟังก์ชันตรีโกณมิติ ตอน 5 (เพิ่มเติม ม.5 เล่ม 1)","xyw4t4wk-Oo"],["สรุปสูตรตรีโกณมิติ","RBd1Oui-k1M"]],
 "math5-1":[["วิธีใช้ “กฎ sin, cos” (ตรีโกณมิติ ม.5)","JjOzTuT38Oo"],["ตรีโกณมิติ EP.8/8 กฎของไซน์และโคไซน์ หาระยะทางและความสูง","etLiLXH3T7c"]],
 "math5-2":[["สรุป 7 สูตรเรขาคณิตวิเคราะห์: ระยะห่าง จุดกึ่งกลาง ความชัน","po-OgK_NNeU"],["เรขาคณิตวิเคราะห์ EP.3/6 ความชัน เส้นขนาน เส้นตั้งฉาก","UW2yZWWEFEE"]],
 "python5-0":[["เรียนรู้โครงสร้างข้อมูล Tuple ใน Python","lx2hF_QJX-0"],["Dictionary, Tuple, Set: Python Basics (ภาษาอังกฤษ)","EidbDdXPewc"]],
 "python5-1":[["สอนไพธอน: dictionary ที่ key เป็น composite key","zl9-vY05uP8"],["สอนไพธอน: ใช้ Counter นับความถี่ของข้อมูล","tD0CVHBfx7w"]],
 "python5-2":[["อ่านและเขียน Text File ง่ายๆ ด้วย Python","GQvRTHWORNo"]],
 "tpat35-0":[["กฎของโอห์ม (Ohm's Law)","meoHbbORCGE"],["I know PHYSICS ep.17 ไฟฟ้ากระแสตรง: กฎของโอห์มและวงจร","C_AricAZoX8"]],
 "tpat35-1":[["การต่อตัวต้านทานแบบอนุกรมและแบบขนาน","Es6diB0veUE"],["Physics EP.5(6) วงจรตัวต้านทานแบบผสม","qKiE8cJDwuc"]],
 "tgat5-0":[["Reported Speech: Direct and Indirect Speech (ภาษาอังกฤษ)","k7KjxyZ9W2I"]],
 "tgat5-1":[["แตกศัพท์ Vocab + เทคนิค Reading TGAT1","V-APlsqz0fQ"],["ติว TGAT 1 ภาษาอังกฤษ EP 05","BW82RMgvD3w"]],
 "tgat5-2":[["ติว TGAT2 มิติสัมพันธ์ (พี่หมอแม็ค เพลย์ลิสต์)","list=PLs23F5VjkryCov6555IiwSn6PocENoxJd"],["ติวฟรี TGAT2 พาร์ทมิติสัมพันธ์ (Live 15)","UukQ68XUENs"]]
});
