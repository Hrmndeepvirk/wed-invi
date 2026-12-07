import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:get/get.dart';
import 'package:intl/intl.dart';

class GuestbookEntry {
  const GuestbookEntry({
    required this.name,
    required this.message,
    required this.emoji,
    required this.createdAt,
    this.id,
  });

  final String name, message, emoji;
  final DateTime createdAt;
  final String? id;

  String get date => DateFormat('d MMM yyyy').format(createdAt);

  factory GuestbookEntry.fromDoc(DocumentSnapshot doc) {
    final d = doc.data() as Map<String, dynamic>;
    return GuestbookEntry(
      id: doc.id,
      name: d['name'] as String? ?? '',
      message: d['message'] as String? ?? '',
      emoji: d['emoji'] as String? ?? '❤️',
      createdAt: (d['createdAt'] as Timestamp?)?.toDate() ?? DateTime.now(),
    );
  }
}

class GuestbookController extends GetxController {
  final entries    = <GuestbookEntry>[].obs;
  final submitting = false.obs;
  final submitted  = false.obs;

  static final _samples = [
    GuestbookEntry(name: 'Gurpreet & Family', emoji: '🙏', createdAt: DateTime.now(),
        message: 'Waheguru bless this beautiful union! Wishing you both a lifetime of love and grace.'),
    GuestbookEntry(name: 'Navneet Kaur', emoji: '❤️', createdAt: DateTime.now(),
        message: 'Simran, you are a dream bride! Harman, the luckiest man alive. Congratulations!'),
    GuestbookEntry(name: 'Amrit Singh', emoji: '✨', createdAt: DateTime.now(),
        message: 'May your home always be filled with love and the sound of Waheguru\'s kirtan. Chardi Kala! ✨'),
  ];

  @override
  void onInit() {
    super.onInit();
    entries.addAll(_samples);
    fetchAll();
  }

  Future<void> fetchAll() async {
    try {
      final snap = await FirebaseFirestore.instance
          .collection('guestbook')
          .orderBy('createdAt', descending: true)
          .limit(30)
          .get();
      if (snap.docs.isNotEmpty) {
        entries.value = snap.docs.map(GuestbookEntry.fromDoc).toList();
      }
    } catch (_) {}
  }

  Future<void> submit({
    required String name,
    required String message,
    required String emoji,
  }) async {
    if (name.isEmpty || message.isEmpty) return;
    submitting.value = true;

    final entry = GuestbookEntry(
      name: name,
      message: message,
      emoji: emoji,
      createdAt: DateTime.now(),
    );

    entries.insert(0, entry);
    submitted.value = true;

    try {
      await FirebaseFirestore.instance.collection('guestbook').add({
        'name': entry.name,
        'message': entry.message,
        'emoji': entry.emoji,
        'createdAt': FieldValue.serverTimestamp(),
      });
    } catch (_) {}

    submitting.value = false;

    Future.delayed(const Duration(seconds: 4), () {
      submitted.value = false;
    });
  }
}
