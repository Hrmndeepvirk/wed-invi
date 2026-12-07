import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:get/get.dart';
import '../../controllers/guestbook_controller.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../shared/widgets/glass_card.dart';
import '../../shared/widgets/luxury_button.dart';
import '../../shared/widgets/section_header.dart';

class GuestbookSection extends StatefulWidget {
  const GuestbookSection({super.key});

  @override
  State<GuestbookSection> createState() => _GuestbookSectionState();
}

class _GuestbookSectionState extends State<GuestbookSection> {
  final _nameCtrl = TextEditingController();
  final _msgCtrl  = TextEditingController();
  String _emoji   = '🌸';

  final _emojis = ['🌸', '🙏', '💍', '✨', '❤️', '🎶', '🌼', '💐', '🥂'];

  @override
  void dispose() {
    _nameCtrl.dispose();
    _msgCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final ctrl = Get.find<GuestbookController>();
    final isMobile = MediaQuery.of(context).size.width < 768;

    return Padding(
      padding: EdgeInsets.symmetric(vertical: 80, horizontal: isMobile ? 20 : 60),
      child: Column(
        children: [
          const SectionHeader(
            punjabi: 'ਸੁਨੇਹੇ ਦੀ ਕਿਤਾਬ',
            title: 'Guestbook',
            subtitle: 'Leave a message for Simran & Harman.',
          ),
          const SizedBox(height: 48),

          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 700),
            child: Column(
              children: [
                GlassCard(
                  borderRadius: 22,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Your Message', style: AppTextStyles.label),
                      const SizedBox(height: 16),

                      Row(
                        children: [
                          Text('Pick an emoji:',
                              style: AppTextStyles.ui(size: 12, color: AppColors.textMuted)),
                          const SizedBox(width: 12),
                          Wrap(
                            spacing: 8,
                            children: _emojis.map((e) => GestureDetector(
                              onTap: () => setState(() => _emoji = e),
                              child: AnimatedContainer(
                                duration: 200.ms,
                                padding: const EdgeInsets.all(6),
                                decoration: BoxDecoration(
                                  color: e == _emoji
                                      ? AppColors.gold.withValues(alpha: 0.15)
                                      : Colors.transparent,
                                  borderRadius: BorderRadius.circular(8),
                                  border: Border.all(
                                    color: e == _emoji
                                        ? AppColors.gold.withValues(alpha: 0.4)
                                        : Colors.transparent,
                                  ),
                                ),
                                child: Text(e, style: const TextStyle(fontSize: 18)),
                              ),
                            )).toList(),
                          ),
                        ],
                      ),
                      const SizedBox(height: 14),

                      _Field(controller: _nameCtrl, hint: 'Your name', maxLines: 1),
                      const SizedBox(height: 12),

                      _Field(controller: _msgCtrl, hint: 'Write your blessing or message...', maxLines: 4),
                      const SizedBox(height: 20),

                      Obx(() => Column(
                        children: [
                          if (ctrl.submitted.value)
                            Container(
                              padding: const EdgeInsets.all(16),
                              decoration: BoxDecoration(
                                color: AppColors.gold.withValues(alpha: 0.08),
                                borderRadius: BorderRadius.circular(12),
                                border: Border.all(color: AppColors.gold.withValues(alpha: 0.25)),
                              ),
                              child: Row(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: [
                                  Text('❤️  Thank you! Your blessing was added.',
                                      style: AppTextStyles.ui(size: 13, color: AppColors.textGold)),
                                ],
                              ),
                            ).animate().fadeIn().scale()
                          else
                            LuxuryButton(
                              label: ctrl.submitting.value ? 'Sending...' : 'Leave a Blessing',
                              icon: Icons.favorite_outline,
                              variant: LuxuryButtonVariant.gold,
                              fullWidth: true,
                              onTap: ctrl.submitting.value ? null : _submit,
                            ),
                        ],
                      )),
                    ],
                  ),
                ),

                const SizedBox(height: 40),

                Obx(() => Column(
                  children: [
                    for (int i = 0; i < ctrl.entries.length; i++)
                      Padding(
                        padding: const EdgeInsets.only(bottom: 12),
                        child: _EntryCard(entry: ctrl.entries[i], index: i),
                      ),
                  ],
                )),
              ],
            ),
          ),
        ],
      ),
    );
  }

  void _submit() {
    if (_nameCtrl.text.trim().isEmpty || _msgCtrl.text.trim().isEmpty) return;
    Get.find<GuestbookController>().submit(
      name: _nameCtrl.text.trim(),
      message: _msgCtrl.text.trim(),
      emoji: _emoji,
    );
    _nameCtrl.clear();
    _msgCtrl.clear();
    setState(() => _emoji = '🌸');
  }
}

class _Field extends StatelessWidget {
  const _Field({required this.controller, required this.hint, required this.maxLines});
  final TextEditingController controller;
  final String hint;
  final int maxLines;

  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: controller,
      maxLines: maxLines,
      style: AppTextStyles.ui(size: 14, color: AppColors.textPrimary),
      decoration: InputDecoration(
        hintText: hint,
        hintStyle: AppTextStyles.ui(size: 14, color: AppColors.textMuted.withValues(alpha: 0.6)),
        filled: true,
        fillColor: AppColors.bgSecondary.withValues(alpha: 0.4),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide(color: AppColors.gold.withValues(alpha: 0.2)),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide(color: AppColors.gold.withValues(alpha: 0.2)),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide(color: AppColors.gold.withValues(alpha: 0.5), width: 1.5),
        ),
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      ),
    );
  }
}

class _EntryCard extends StatelessWidget {
  const _EntryCard({required this.entry, required this.index});
  final GuestbookEntry entry;
  final int index;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.7),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.gold.withValues(alpha: 0.2)),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(entry.emoji, style: const TextStyle(fontSize: 24)),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Text(entry.name,
                        style: AppTextStyles.ui(size: 13, weight: FontWeight.w600, color: AppColors.textPrimary)),
                    const Spacer(),
                    Text(entry.date,
                        style: AppTextStyles.caption.copyWith(fontSize: 10)),
                  ],
                ),
                const SizedBox(height: 6),
                Text(entry.message, style: AppTextStyles.body.copyWith(height: 1.6)),
              ],
            ),
          ),
        ],
      ),
    ).animate().fadeIn(duration: 400.ms, delay: (index * 60).ms);
  }
}
