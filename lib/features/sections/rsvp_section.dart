import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:get/get.dart';
import '../../controllers/rsvp_controller.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';
import '../../shared/widgets/glass_card.dart';
import '../../shared/widgets/luxury_button.dart';
import '../../shared/widgets/section_header.dart';

class RsvpSection extends StatelessWidget {
  const RsvpSection({super.key});

  @override
  Widget build(BuildContext context) {
    final ctrl = Get.find<RsvpController>();
    final isMobile = MediaQuery.of(context).size.width < 768;

    return Container(
      padding: EdgeInsets.symmetric(vertical: 80, horizontal: isMobile ? 20 : 60),
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          colors: [AppColors.bgSecondary, AppColors.bgPrimary],
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
        ),
      ),
      child: Column(
        children: [
          const SectionHeader(
            punjabi: 'ਸ਼ਾਮਲ ਹੋਵੋ',
            title: 'RSVP',
            subtitle: 'Kindly let us know if you can join the celebration.',
          ),
          const SizedBox(height: 48),

          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 640),
            child: Obx(() => ctrl.submitted.value
                ? _SuccessCard().animate().fadeIn().scale(curve: Curves.elasticOut)
                : _RsvpForm(ctrl: ctrl, isMobile: isMobile)),
          ),
        ],
      ),
    );
  }
}

class _RsvpForm extends StatefulWidget {
  const _RsvpForm({required this.ctrl, required this.isMobile});
  final RsvpController ctrl;
  final bool isMobile;

  @override
  State<_RsvpForm> createState() => _RsvpFormState();
}

class _RsvpFormState extends State<_RsvpForm> {
  final _nameCtrl = TextEditingController();

  @override
  void dispose() {
    _nameCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final ctrl = widget.ctrl;
    return GlassCard(
      borderRadius: 24,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Your Full Name', style: AppTextStyles.label),
          const SizedBox(height: 10),
          _Field(controller: _nameCtrl, hint: 'Enter your name'),
          const SizedBox(height: 24),

          Text('Will you be joining us?', style: AppTextStyles.label),
          const SizedBox(height: 12),
          Obx(() => Wrap(
            spacing: 10,
            runSpacing: 10,
            children: [
              _AttendingButton(
                label: '🎉 Yes, with joy!',
                value: AttendingStatus.yes,
                current: ctrl.attending.value,
                onTap: () => ctrl.attending.value = AttendingStatus.yes,
              ),
              _AttendingButton(
                label: '🤔 Maybe',
                value: AttendingStatus.maybe,
                current: ctrl.attending.value,
                onTap: () => ctrl.attending.value = AttendingStatus.maybe,
              ),
              _AttendingButton(
                label: '😢 Regretfully no',
                value: AttendingStatus.no,
                current: ctrl.attending.value,
                onTap: () => ctrl.attending.value = AttendingStatus.no,
              ),
            ],
          )),

          const SizedBox(height: 24),

          Text('How many guests (including you)?', style: AppTextStyles.label),
          const SizedBox(height: 12),
          Obx(() => Row(
            children: [
              _CountButton(
                icon: Icons.remove,
                onTap: () { if (ctrl.guestCount.value > 1) ctrl.guestCount.value--; },
              ),
              const SizedBox(width: 16),
              Container(
                width: 56,
                height: 48,
                decoration: BoxDecoration(
                  color: AppColors.bgSecondary,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: AppColors.gold.withValues(alpha: 0.3)),
                ),
                child: Center(
                  child: Text(
                    '${ctrl.guestCount.value}',
                    style: AppTextStyles.display(size: 22, color: AppColors.textPrimary),
                  ),
                ),
              ),
              const SizedBox(width: 16),
              _CountButton(
                icon: Icons.add,
                onTap: () { if (ctrl.guestCount.value < 10) ctrl.guestCount.value++; },
              ),
            ],
          )),

          const SizedBox(height: 24),

          Text('Meal preference', style: AppTextStyles.label),
          const SizedBox(height: 12),
          Obx(() => Wrap(
            spacing: 10,
            runSpacing: 10,
            children: [
              for (final m in ['Vegetarian 🥦', 'Non-Vegetarian 🍗', 'Jain 🌿'])
                _MealChip(
                  label: m,
                  selected: ctrl.mealPreference.value == m,
                  onTap: () => ctrl.mealPreference.value = m,
                ),
            ],
          )),

          const SizedBox(height: 28),

          Text('Which events will you attend?', style: AppTextStyles.label),
          const SizedBox(height: 12),
          Obx(() => Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              for (final event in kEvents)
                _EventCheckChip(
                  event: event,
                  selected: ctrl.selectedEvents.contains(event.id),
                  onTap: () {
                    if (ctrl.selectedEvents.contains(event.id)) {
                      ctrl.selectedEvents.remove(event.id);
                    } else {
                      ctrl.selectedEvents.add(event.id);
                    }
                  },
                ),
            ],
          )),

          const SizedBox(height: 28),

          Obx(() => LuxuryButton(
            label: ctrl.submitting.value ? 'Sending...' : 'Confirm Attendance',
            icon: Icons.favorite,
            variant: LuxuryButtonVariant.gold,
            fullWidth: true,
            onTap: ctrl.submitting.value
                ? null
                : () => ctrl.submit(name: _nameCtrl.text.trim()),
          )),
        ],
      ),
    );
  }
}

class _SuccessCard extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return GlassCard(
      borderRadius: 24,
      child: Column(
        children: [
          const Text('🎉', style: TextStyle(fontSize: 56)),
          const SizedBox(height: 16),
          Text('Thank You!',
              style: AppTextStyles.display(size: 28, weight: FontWeight.w400, color: AppColors.textPrimary)),
          const SizedBox(height: 10),
          Text('We\'ve received your RSVP.\nSimran & Harman can\'t wait to celebrate with you!',
              style: AppTextStyles.body.copyWith(height: 1.7),
              textAlign: TextAlign.center),
          const SizedBox(height: 20),
          Text('ਧੰਨ ਧੰਨ ਵਾਹਿਗੁਰੂ ਜੀ',
              style: AppTextStyles.punjabi(size: 16, color: AppColors.gold),
              textAlign: TextAlign.center),
        ],
      ),
    );
  }
}


class _AttendingButton extends StatelessWidget {
  const _AttendingButton({required this.label, required this.value, required this.current, required this.onTap});
  final String label;
  final AttendingStatus value, current;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final selected = value == current;
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: 200.ms,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
        decoration: BoxDecoration(
          gradient: selected ? AppColors.goldGradient : null,
          color: selected ? null : AppColors.bgSecondary.withValues(alpha: 0.7),
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: selected ? Colors.transparent : AppColors.gold.withValues(alpha: 0.2),
          ),
          boxShadow: selected
              ? [BoxShadow(color: AppColors.gold.withValues(alpha: 0.3), blurRadius: 12)]
              : null,
        ),
        child: Text(
          label,
          style: AppTextStyles.ui(
            size: 13,
            color: selected ? const Color(0xFF1a0e03) : AppColors.textSecondary,
            weight: FontWeight.w500,
          ),
        ),
      ),
    );
  }
}

class _CountButton extends StatelessWidget {
  const _CountButton({required this.icon, required this.onTap});
  final IconData icon;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 40,
        height: 40,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          color: Colors.white.withValues(alpha: 0.8),
          border: Border.all(color: AppColors.gold.withValues(alpha: 0.35)),
          boxShadow: [BoxShadow(color: AppColors.gold.withValues(alpha: 0.1), blurRadius: 8)],
        ),
        child: Icon(icon, size: 18, color: AppColors.goldDark),
      ),
    );
  }
}

class _MealChip extends StatelessWidget {
  const _MealChip({required this.label, required this.selected, required this.onTap});
  final String label;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: 200.ms,
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        decoration: BoxDecoration(
          color: selected ? AppColors.gold.withValues(alpha: 0.12) : AppColors.bgSecondary.withValues(alpha: 0.5),
          borderRadius: BorderRadius.circular(10),
          border: Border.all(
            color: selected ? AppColors.gold.withValues(alpha: 0.5) : AppColors.gold.withValues(alpha: 0.15),
            width: selected ? 1.5 : 1,
          ),
        ),
        child: Text(label, style: AppTextStyles.ui(size: 12, color: selected ? AppColors.textGold : AppColors.textMuted)),
      ),
    );
  }
}

class _EventCheckChip extends StatelessWidget {
  const _EventCheckChip({required this.event, required this.selected, required this.onTap});
  final WeddingEvent event;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: 200.ms,
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
        decoration: BoxDecoration(
          color: selected ? AppColors.gold.withValues(alpha: 0.1) : Colors.transparent,
          borderRadius: BorderRadius.circular(10),
          border: Border.all(
            color: selected ? AppColors.gold.withValues(alpha: 0.5) : AppColors.gold.withValues(alpha: 0.2),
          ),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(event.icon, style: const TextStyle(fontSize: 14)),
            const SizedBox(width: 6),
            Text(event.name.split(' ').first,
                style: AppTextStyles.ui(size: 12, color: selected ? AppColors.textGold : AppColors.textMuted)),
            if (selected) ...[
              const SizedBox(width: 4),
              Icon(Icons.check, size: 12, color: AppColors.gold),
            ],
          ],
        ),
      ),
    );
  }
}

class _Field extends StatelessWidget {
  const _Field({required this.controller, required this.hint});
  final TextEditingController controller;
  final String hint;

  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: controller,
      style: AppTextStyles.ui(size: 14, color: AppColors.textPrimary),
      decoration: InputDecoration(
        hintText: hint,
        hintStyle: AppTextStyles.ui(size: 14, color: AppColors.textMuted.withValues(alpha: 0.6)),
        filled: true,
        fillColor: AppColors.bgSecondary.withValues(alpha: 0.4),
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12),
            borderSide: BorderSide(color: AppColors.gold.withValues(alpha: 0.2))),
        enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12),
            borderSide: BorderSide(color: AppColors.gold.withValues(alpha: 0.2))),
        focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12),
            borderSide: BorderSide(color: AppColors.gold.withValues(alpha: 0.5), width: 1.5)),
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      ),
    );
  }
}
